function sendHtml(res, status, html) {
    res.writeHead(status, {
        "Content-Type": "text/html; charset=utf-8"
    });

    res.end(html);
}

function sendJson(res, status, data) {
    res.writeHead(status, {
        "Content-Type": "application/json; charset=utf-8"
    });

    res.end(JSON.stringify(data));
}

function readBody(req) {
    return new Promise((resolve, reject) => {
        let body = "";
        let size = 0;
        let tooLarge = false;

        req.on("data", (chunk) => {
            if (tooLarge) return;

            size += chunk.length;

            if (size > 10 * 1024) {
                tooLarge = true;

                const error = new Error("Body too large");
                error.status = 413;

                reject(error);
                return;
            }

            body += chunk.toString();
        });

        req.on("end", () => {
            if (!tooLarge) {
                resolve(
                    Object.fromEntries(
                        new URLSearchParams(body)
                    )
                );
            }
        });

        req.on("error", reject);
    });
}

function parseQuery(url) {
    return Object.fromEntries(url.searchParams);
}

module.exports = {
    sendHtml,
    sendJson,
    readBody,
    parseQuery
};