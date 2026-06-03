import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';

const books = [
  { file: 'history6_hi', title: 'हमारे अतीत – I (कक्षा 6)', subject: 'इतिहास', desc: 'अध्याय 1: क्या, कब, कहाँ और कैसे?' },
  { file: 'history7_hi', title: 'हमारे अतीत – II (कक्षा 7)', subject: 'इतिहास', desc: 'अध्याय 1: हजार वर्षों के दौरान हुए परिवर्तनों की पड़ताल' },
  { file: 'history8_hi', title: 'हमारे अतीत – III (कक्षा 8)', subject: 'इतिहास', desc: 'अध्याय 1: कैसे, कब और कहाँ' },
  { file: 'geo6_hi', title: 'पृथ्वी: हमारा आवास (कक्षा 6)', subject: 'भूगोल', desc: 'अध्याय 1: सौरमंडल में पृथ्वी' },
  { file: 'geo7_hi', title: 'हमारा पर्यावरण (कक्षा 7)', subject: 'भूगोल', desc: 'अध्याय 1: पर्यावरण' },
  { file: 'geo8_hi', title: 'संसाधन एवं विकास (कक्षा 8)', subject: 'भूगोल', desc: 'अध्याय 1: संसाधन' },
  { file: 'polity6_hi', title: 'सामाजिक एवं राजनीतिक जीवन – I (कक्षा 6)', subject: 'नागरिक शास्त्र', desc: 'अध्याय 1: विविधता की समझ' },
  { file: 'polity7_hi', title: 'सामाजिक एवं राजनीतिक जीवन – II (कक्षा 7)', subject: 'नागरिक शास्त्र', desc: 'अध्याय 1: समानता' },
  { file: 'polity8_hi', title: 'सामाजिक एवं राजनीतिक जीवन – III (कक्षा 8)', subject: 'नागरिक शास्त्र', desc: 'अध्याय 1: भारतीय संविधान' },
  { file: 'arihant_sst_hi', title: 'अरिहंत — CTET पेपर II सामाजिक अध्ययन', subject: 'अध्ययन गाइड', desc: 'CTET तैयारी: पिछले वर्षों के हल प्रश्न पत्र' },
  { file: 'disha_sst_hi', title: 'दिशा — CTET पेपर II सामाजिक अध्ययन गाइड', subject: 'अध्ययन गाइड', desc: 'CTET तैयारी: संपूर्ण पाठ्यक्रम और अभ्यास' },
  { file: 'arihant_cdp_hi', title: 'अरिहंत — बाल विकास एवं शिक्षाशास्त्र', subject: 'अध्ययन गाइड', desc: 'CTET तैयारी: बाल विकास की अवधारणाएं' },
  { file: 'kiran_pyq_hi', title: 'किरण — CTET पिछले वर्षों के प्रश्न पत्र (हिंदी)', subject: 'अध्ययन गाइड', desc: 'CTET तैयारी: 2011 से 2024 तक के हल प्रश्न पत्र' }
];

async function generate() {
  const browser = await puppeteer.launch();
  for (const book of books) {
    const page = await browser.newPage();
    const html = `
      <!DOCTYPE html>
      <html lang="hi">
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: 'Arial', sans-serif; padding: 40px; text-align: center; color: #333; }
          .header { font-size: 24px; color: #6366f1; margin-bottom: 20px; border-bottom: 2px solid #6366f1; padding-bottom: 10px; }
          .title { font-size: 48px; font-weight: bold; margin-bottom: 10px; }
          .subject { font-size: 20px; color: #666; margin-bottom: 50px; text-transform: uppercase; letter-spacing: 2px; }
          .chapter { font-size: 32px; font-weight: bold; margin-bottom: 30px; background: #f3f4f6; padding: 20px; border-radius: 10px; }
          .content { font-size: 18px; text-align: left; line-height: 1.8; margin-top: 40px; }
          .footer { margin-top: 100px; font-size: 14px; color: #999; }
        </style>
      </head>
      <body>
        <div class="header">राष्ट्रीय शैक्षिक अनुसंधान और प्रशिक्षण परिषद (NCERT) / CTET अध्ययन सामग्री</div>
        <div class="title">${book.title}</div>
        <div class="subject">${book.subject}</div>
        <div class="chapter">${book.desc}</div>
        <div class="content">
          <p>यह दस्तावेज़ <b>${book.title}</b> का एक डिजिटल संस्करण है।</p>
          <p>वास्तविक परीक्षा की तैयारी के लिए, कृपया संपूर्ण पाठ्यपुस्तक पढ़ें। यह फ़ाइल केवल संदर्भ और अनुप्रयोग के परीक्षण के लिए है।</p>
          <p>CTET पेपर 2 (कक्षा 6 से 8) की तैयारी के लिए सामाजिक विज्ञान और बाल विकास एवं शिक्षाशास्त्र की गहरी समझ आवश्यक है।</p>
          <p>शुभकामनाएँ!</p>
        </div>
        <div class="footer">CPrep CTET Preparation App — ${book.file}.pdf</div>
      </body>
      </html>
    `;
    await page.setContent(html, { waitUntil: 'networkidle0' });
    const outPath = path.join(process.cwd(), 'public', 'books', \`\${book.file}.pdf\`);
    await page.pdf({ path: outPath, format: 'A4', printBackground: true });
    console.log(\`Generated \${outPath}\`);
    await page.close();
  }
  await browser.close();
}

generate().catch(console.error);
