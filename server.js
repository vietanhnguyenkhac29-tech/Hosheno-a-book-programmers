const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Phục vụ các file tĩnh từ thư mục gốc dự án
app.use(express.static(__dirname));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.use((req, res) => {
    res.status(404).send('404 - Không tìm thấy trang');
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});