const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");

const { calculateAttendance } = require("./lib/calculator");
const { validate } = require("./lib/validate");

const {
    readHistory,
    addHistory,
    clearHistory
} = require("./lib/storage");

const {
    sendHtml,
    sendJson,
    readBody,
    parseQuery
} = require("./lib/http-utils");

const PORT = process.env.PORT || 3000;

const studentName = "Urazaliyeva Guldariya";
const studentId = "253072";

function escapeHtml(value) {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

function footer() {
    return `<footer>${escapeHtml(studentName)} |
        ${escapeHtml(studentId)} | Variant 20</footer>`;
}

function page(title, content) {
    return `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport"
                  content="width=device-width, initial-scale=1">
            <title>${title}</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <main>
                <h1>${title}</h1>
                ${content}
            </main>
            ${footer()}
        </body>
        </html>
    `;
}

async function showForm(values = {}, errors = {}) {
    let html = await fs.readFile(
        path.join(__dirname, "public/index.html"),
        "utf8"
    );

    const fields = [
        "totalSessions",
        "attendedSessions",
        "excusedAbsences"
    ];

    for (const field of fields) {
        html = html.replace(
            `{{${field}}}`,
            () => escapeHtml(values[field])
        );

        html = html.replace(
            `{{${field}Error}}`,
            () => escapeHtml(errors[field])
        );
    }

    return html.replace("{{footer}}", () => footer());
}

const routes = {
    "/": ["GET"],
    "/style.css": ["GET"],
    "/calculate": ["POST"],
    "/api/calculate": ["GET"],
    "/api/history": ["GET", "DELETE"],
    "/history": ["GET"],
    "/about": ["GET"]
};

const server = http.createServer(async (req, res) => {
    const start = performance.now();

    res.on("finish", () => {
        const duration = performance.now() - start;

        console.log(
            `${new Date().toISOString()} ${req.method} ` +
            `${req.url} ${res.statusCode} ${duration.toFixed(1)}ms`
        );
    });

    try {
        const url = new URL(req.url, "http://localhost");
        const pathname = url.pathname;
        const method = req.method;

        const isApi = pathname.startsWith("/api/");

        if (!Object.hasOwn(routes, pathname)) {
            if (isApi) {
                return sendJson(res, 404, {
                    error: "Not found"
                });
            }

            return sendHtml(res, 404, page(
                "404 - Not Found",
                '<a href="/">Go back</a>'
            ));
        }

        if (!routes[pathname].includes(method)) {
            res.setHeader("Allow", routes[pathname].join(", "));

            if (isApi) {
                return sendJson(res, 405, {
                    error: "Method not allowed"
                });
            }

            return sendHtml(res, 405, page(
                "405 - Method Not Allowed",
                '<a href="/">Go back</a>'
            ));
        }

        if (pathname === "/") {
            return sendHtml(res, 200, await showForm());
        }

        if (pathname === "/style.css") {
            const css = await fs.readFile(
                path.join(__dirname, "public/style.css"),
                "utf8"
            );

            res.writeHead(200, {
                "Content-Type": "text/css; charset=utf-8"
            });

            return res.end(css);
        }

        if (pathname === "/calculate" ||
            pathname === "/api/calculate") {

            const raw = method === "POST"
                ? await readBody(req)
                : parseQuery(url);

            const checked = validate(raw);

            if (!checked.ok) {
                if (isApi) {
                    return sendJson(res, 400, {
                        error: "ValidationError",
                        details: checked.errors
                    });
                }

                return sendHtml(
                    res,
                    400,
                    await showForm(raw, checked.errors)
                );
            }

            const input = checked.values;
            const result = calculateAttendance(input);

            const record = await addHistory(input, result);

            if (isApi) {
                return sendJson(res, 200, {
                    input,
                    result,
                    calculatedAt: record.createdAt
                });
            }

            let color = "green";

            if (result.status === "At risk") {
                color = "yellow";
            } else if (result.status === "Not eligible") {
                color = "red";
            }

            return sendHtml(res, 200, page(
                "Attendance Result",
                `
                <p>Total sessions: ${input.totalSessions}</p>
                <p>Attended: ${input.attendedSessions}</p>
                <p>Excused: ${input.excusedAbsences}</p>

                <h2>${result.attendance.toFixed(2)}%</h2>

                <p class="status ${color}">
                    ${result.status}
                </p>

                <p>Sessions you can miss: ${result.canMiss}</p>

                <a href="/">Calculate again</a>
                <a href="/history">View last 10 calculations</a>
                `
            ));
        }

        if (pathname === "/api/history") {
            if (method === "DELETE") {
                await clearHistory();

                res.writeHead(204);
                return res.end();
            }

            const rawLimit = url.searchParams.get("limit");
            const limit = rawLimit === null
                ? 20
                : Number(rawLimit);

            if (!Number.isInteger(limit) ||
                limit < 1 || limit > 100) {

                return sendJson(res, 400, {
                    error: "Limit must be between 1 and 100"
                });
            }

            const history = await readHistory();

            return sendJson(res, 200, history.slice(0, limit));
        }

        if (pathname === "/history") {
            const history = await readHistory();

            const items = history.slice(0, 10).map(record => `
                <div class="history-item">
                    <p>Attendance:
                        ${record.result.attendance.toFixed(2)}%
                    </p>
                    <p>Status:
                        ${escapeHtml(record.result.status)}
                    </p>
                    <p>Date: ${escapeHtml(record.createdAt)}</p>
                </div>
            `).join("");

            return sendHtml(res, 200, page(
                "Calculation History",
                `${items || "<p>No calculations yet.</p>"}
                <a href="/">Go back</a>`
            ));
        }

        if (pathname === "/about") {
            return sendHtml(res, 200, page(
                "About Project",
                `
                <p>Name: ${escapeHtml(studentName)}</p>
                <p>Student ID: ${escapeHtml(studentId)}</p>
                <p>Variant: 20</p>
                <p>Domain: Student Clubs and Attendance</p>
                <p>Course: Web Technologies 2 (Back End)</p>
                <a href="/">Go back</a>
                `
            ));
        }

    } catch (error) {
        console.error(error);

        const status = error.status === 413 ? 413 : 500;

        const message = status === 413
            ? "Request body is too large"
            : "Internal Server Error";

        if (req.url.startsWith("/api/")) {
            return sendJson(res, status, {
                error: message
            });
        }

        return sendHtml(res, status, page(
            message,
            '<a href="/">Go back</a>'
        ));
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});