// ===================================
// واتساب و جيميل - إرسال الطلبات
// ===================================

// Send order to WhatsApp
function sendOrderToWhatsApp(orderData) {
    const whatsappNumber = '9647835345474'; // رقم الواتساب مع رمز الدولة
    
    // Create order message
    let message = `🛒 *طلب جديد من متجر الهب*\n\n`;
    message += `📋 *رقم الطلب:* ${orderData.orderNumber}\n`;
    message += `📅 *التاريخ:* ${new Date(orderData.timestamp).toLocaleString('ar-IQ')}\n\n`;
    
    message += `👤 *معلومات الزبون:*\n`;
    message += `الاسم: ${orderData.customer.name}\n`;
    message += `الموبايل: ${orderData.customer.phone}\n`;
    message += `البريد: ${orderData.customer.email}\n`;
    message += `المحافظة: ${orderData.customer.governorate}\n`;
    message += `العنوان: ${orderData.customer.address}\n\n`;
    
    message += `🛍️ *المنتجات:*\n`;
    orderData.items.forEach(item => {
        message += `• ${item.name} × ${item.quantity} = $${(item.price * item.quantity).toFixed(2)}\n`;
    });
    
    message += `\n💰 *المجموع الكلي:* $${orderData.total.toFixed(2)}\n`;
    
    if (orderData.customer.notes) {
        message += `\n📝 *ملاحظات:* ${orderData.customer.notes}\n`;
    }
    
    // Encode message for URL
    const encodedMessage = encodeURIComponent(message);
    
    // Open WhatsApp
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
}

// Send order to Email
function sendOrderToEmail(orderData) {
    const email = 'aeprelaaa00734@gmail.com';
    const subject = `طلب جديد ${orderData.orderNumber} - متجر الهب`;
    
    let body = `طلب جديد من متجر الهب\n\n`;
    body += `رقم الطلب: ${orderData.orderNumber}\n`;
    body += `التاريخ: ${new Date(orderData.timestamp).toLocaleString('ar-IQ')}\n\n`;
    
    body += `معلومات الزبون:\n`;
    body += `الاسم: ${orderData.customer.name}\n`;
    body += `الموبايل: ${orderData.customer.phone}\n`;
    body += `البريد: ${orderData.customer.email}\n`;
    body += `المحافظة: ${orderData.customer.governorate}\n`;
    body += `العنوان: ${orderData.customer.address}\n\n`;
    
    body += `المنتجات:\n`;
    orderData.items.forEach(item => {
        body += `${item.name} × ${item.quantity} = $${(item.price * item.quantity).toFixed(2)}\n`;
    });
    
    body += `\nالمجموع الكلي: $${orderData.total.toFixed(2)}\n`;
    
    if (orderData.customer.notes) {
        body += `\nملاحظات: ${orderData.customer.notes}\n`;
    }
    
    // Create mailto link
    const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoLink, '_blank');
}
