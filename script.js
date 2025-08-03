function startResearch() {
    const topic = document.getElementById('topicInput').value;
    const statusElement = document.getElementById('status');
    // QUAN TRỌNG: Dán Webhook URL "Test" từ n8n của bạn vào đây
    const webhookUrl = 'http://localhost:5678/webhook-test/02cfcfc8-5aad-47d0-a784-0d72f5232493Y';

    if (!topic) {
        statusElement.innerText = 'Vui lòng nhập một chủ đề!';
        return;
    }

    statusElement.innerText = 'Đang gửi yêu cầu cho Leo, vui lòng chờ...';

    fetch(webhookUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ topic: topic }), // Gửi đi dưới dạng { "topic": "nội dung bạn nhập" }
    })
    .then(response => {
        if (response.ok) {
             statusElement.innerText = 'Yêu cầu đã được xử lý! Leo đang làm việc, hãy kiểm tra Google Drive của bạn sau vài phút.';
        } else {
            statusElement.innerText = 'Có lỗi xảy ra khi gửi yêu cầu!';
        }
    })
    .catch((error) => {
        statusElement.innerText = 'Lỗi mạng hoặc không thể kết nối!';
        console.error('Error:', error);
    });
}