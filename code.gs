// Code.gs - Google Apps Script for Form Handling

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    
    // Email configuration
    const recipientEmail = "chennaipropconsultant@gmail.com";
    const subject = "🏠 New Property Inquiry: " + (data.interest || "General");
    
    // Beautiful HTML Email
    const htmlBody = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
</head>
<body style="margin: 0; padding: 0; background-color: #121212; font-family: Georgia, serif;">
  
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #121212; padding: 40px 20px;">
    <tr>
      <td align="center">
        
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #1e1e1e; border-radius: 16px; overflow: hidden; border: 1px solid #c5a059;">
          
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #c5a059 0%, #a07d3a 100%); padding: 40px; text-align: center;">
              <h1 style="margin: 0; color: #121212; font-size: 28px;">
                🏠 Chennai Property Consultant
              </h1>
              <p style="margin: 10px 0 0; color: #1e1e1e; font-size: 14px;">
                New Property Inquiry Received
              </p>
            </td>
          </tr>

          <!-- Alert -->
          <tr>
            <td style="padding: 30px 40px 0;">
              <table width="100%" style="background: #2a2a2a; border-radius: 10px; border-left: 4px solid #c5a059;">
                <tr>
                  <td style="padding: 20px;">
                    <p style="margin: 0; color: #c5a059; font-size: 16px; font-weight: bold;">
                      📬 New Lead Alert!
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Customer Details -->
          <tr>
            <td style="padding: 30px 40px;">
              <h2 style="color: #c5a059; font-size: 20px; margin: 0 0 20px; border-bottom: 1px solid #2a2a2a; padding-bottom: 10px;">
                👤 Customer Details
              </h2>
              
              <table width="100%" cellpadding="10" style="color: #e5e5e5;">
                <tr>
                  <td width="120" style="color: #a8a8a8; font-size: 14px;">Name:</td>
                  <td style="font-size: 16px; font-weight: bold;">${data.name}</td>
                </tr>
                <tr>
                  <td style="color: #a8a8a8; font-size: 14px;">Phone:</td>
                  <td>
                    <a href="tel:${data.phone}" style="color: #c5a059; font-size: 16px; font-weight: bold; text-decoration: none;">
                      ${data.phone}
                    </a>
                  </td>
                </tr>
                <tr>
                  <td style="color: #a8a8a8; font-size: 14px;">Email:</td>
                  <td>
                    <a href="mailto:${data.email || 'Not provided'}" style="color: #c5a059; font-size: 16px; text-decoration: none;">
                      ${data.email || 'Not provided'}
                    </a>
                  </td>
                </tr>
                <tr>
                  <td style="color: #a8a8a8; font-size: 14px;">Interest:</td>
                  <td style="font-size: 16px;">
                    <span style="background: #c5a059; color: #121212; padding: 5px 15px; border-radius: 20px; font-weight: bold;">
                      ${data.interest || 'General Inquiry'}
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Message -->
          ${data.message ? `
          <tr>
            <td style="padding: 0 40px 30px;">
              <h2 style="color: #c5a059; font-size: 20px; margin: 0 0 15px;">
                💬 Message
              </h2>
              <div style="background: #2a2a2a; border-radius: 10px; padding: 20px; color: #e5e5e5; line-height: 1.6;">
                ${data.message.replace(/\n/g, '<br>')}
              </div>
            </td>
          </tr>
          ` : ''}

          <!-- Action Buttons -->
          <tr>
            <td style="padding: 0 40px 30px;" align="center">
              <table cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding-right: 10px;">
                    <a href="tel:${data.phone}" style="display: inline-block; padding: 15px 30px; background: #c5a059; color: #121212; text-decoration: none; border-radius: 8px; font-weight: bold;">
                      📞 Call Now
                    </a>
                  </td>
                  <td>
                    <a href="https://wa.me/91${data.phone}" style="display: inline-block; padding: 15px 30px; background: #25d366; color: white; text-decoration: none; border-radius: 8px; font-weight: bold;">
                      💬 WhatsApp
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Timestamp -->
          <tr>
            <td style="padding: 20px 40px; border-top: 1px solid #2a2a2a; text-align: center;">
              <p style="margin: 0; color: #a8a8a8; font-size: 13px;">
                📅 Received on ${new Date().toLocaleDateString('en-IN', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background: #0a0a0a; padding: 30px; text-align: center;">
              <p style="margin: 0; color: #c5a059; font-size: 18px; font-weight: bold;">
                🏠 Chennai Property Consultant
              </p>
              <p style="margin: 10px 0 0; color: #a8a8a8; font-size: 12px;">
                Premium Real Estate Services in Chennai
              </p>
            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>
    `;

    // Plain text fallback
    const plainBody = `
New Property Inquiry - Chennai Property Consultant
================================================

Name: ${data.name}
Phone: ${data.phone}
Email: ${data.email || 'Not provided'}
Interest: ${data.interest || 'General'}

Message:
${data.message || 'No message provided'}

================================================
Received: ${new Date().toLocaleString('en-IN')}
    `;
    
    // Send email
    MailApp.sendEmail({
      to: recipientEmail,
      subject: subject,
      body: plainBody,
      htmlBody: htmlBody,
      replyTo: data.email || recipientEmail,
      name: "CPC Website"
    });
    
    // Return success
    return ContentService
      .createTextOutput(JSON.stringify({ success: true, message: "Inquiry sent successfully!" }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput("✅ Chennai Property Consultant API is running!")
    .setMimeType(ContentService.MimeType.TEXT);
}