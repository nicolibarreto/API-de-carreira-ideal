function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8"
  });

  response.end(JSON.stringify(payload, null, 2));
}

function sendHtml(response, statusCode, html) {
  response.writeHead(statusCode, {
    "Content-Type": "text/html; charset=utf-8"
  });

  response.end(html);
}

function parseBody(request) {
  return new Promise((resolve, reject) => {
    let rawData = "";

    request.on("data", (chunk) => {
      rawData += chunk;
    });

    request.on("end", () => {
      if (!rawData) {
        resolve({});
        return;
      }

      try {
        resolve(JSON.parse(rawData));
      } catch (error) {
        reject(new Error("JSON invalido no corpo da requisicao."));
      }
    });

    request.on("error", reject);
  });
}

module.exports = {
  sendJson,
  sendHtml,
  parseBody
};
