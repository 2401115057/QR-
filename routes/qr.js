
var express = require('express');
var router = express.Router();

router.get('/', function(req, res, next) {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>QRコード生成</title>
        </head>
        <body>
            <h1>QRコード生成アプリ</h1>
            <p>QRコードにしたい文字やURLを入力してください。</p>
            <input type="text" id="qrText" placeholder="文字やURLを入力">
            <button id="generate">QRコード生成</button>
            <div>
                <img id="qrImage">
            </div>

            <script>
                document.getElementById("generate").onclick = function() {
                    let text = document.getElementById("qrText").value;
                    let url = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + encodeURIComponent(text);
                    document.getElementById("qrImage").src = url;
                };
            </script>
        </body>
        </html>
    `);
});

module.exports = router;
