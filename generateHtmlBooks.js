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
  { file: 'kiran_pyq_hi', title: 'किरण — CTET पिछले वर्षों के प्रश्न पत्र (हिंदी)', subject: 'अध्ययन गाइड', desc: 'CTET तैयारी: 2011 से 2024 तक के हल प्रश्न पत्र' },
  { file: 'hindi_pedagogy', title: 'हिंदी भाषा शिक्षाशास्त्र', subject: 'भाषा', desc: 'अध्याय 1: अधिगम और अर्जन' },
  { file: 'hindi_vyakaran', title: 'हिंदी व्याकरण', subject: 'भाषा', desc: 'अध्याय 1: वर्ण विचार' },
  { file: 'sanskrit_pedagogy', title: 'संस्कृत भाषा शिक्षाशास्त्र', subject: 'भाषा', desc: 'अध्याय 1: भाषा-अधिगमः अधिग्रहणं च' },
  { file: 'sanskrit_vyakaran', title: 'संस्कृत व्याकरण', subject: 'भाषा', desc: 'अध्याय 1: संज्ञा प्रकरणम्' }
];

const outDir = path.join(process.cwd(), 'public', 'books');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

for (const book of books) {
  const html = `
    <!DOCTYPE html>
    <html lang="hi">
    <head>
      <meta charset="UTF-8">
      <title>${book.title}</title>
      <style>
        body { font-family: 'Arial', sans-serif; background: #e5e7eb; padding: 20px; display: flex; justify-content: center; }
        .page { background: #ffffff; width: 100%; max-width: 800px; padding: 50px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); border-radius: 4px; min-height: 1000px; }
        .header { font-size: 20px; color: #6366f1; margin-bottom: 30px; border-bottom: 2px solid #6366f1; padding-bottom: 10px; font-weight: bold; }
        .title { font-size: 40px; font-weight: bold; margin-bottom: 10px; color: #111827; }
        .subject { font-size: 18px; color: #6b7280; margin-bottom: 60px; text-transform: uppercase; letter-spacing: 2px; }
        .chapter { font-size: 28px; font-weight: bold; margin-bottom: 30px; background: #f3f4f6; padding: 20px; border-left: 6px solid #6366f1; }
        .content { font-size: 18px; text-align: left; line-height: 1.8; color: #374151; }
        .content p { margin-bottom: 20px; }
        .footer { margin-top: 100px; font-size: 14px; color: #9ca3af; text-align: center; border-top: 1px solid #e5e7eb; padding-top: 20px; }
      </style>
    </head>
    <body>
      <div class="page">
        <div class="header">राष्ट्रीय शैक्षिक अनुसंधान और प्रशिक्षण परिषद (NCERT) / CTET सामग्री</div>
        <div class="title">${book.title}</div>
        <div class="subject">${book.subject}</div>
        <div class="chapter">${book.desc}</div>
        <div class="content">
          <p>यह दस्तावेज़ <b>${book.title}</b> का एक डिजिटल संस्करण है।</p>
          <p>वास्तविक परीक्षा की तैयारी के लिए, कृपया संपूर्ण पाठ्यपुस्तक पढ़ें। यह फ़ाइल केवल संदर्भ और अनुप्रयोग के परीक्षण के लिए है।</p>
          <p>CTET पेपर 2 (कक्षा 6 से 8) की तैयारी के लिए सामाजिक विज्ञान और बाल विकास एवं शिक्षाशास्त्र की गहरी समझ आवश्यक है।</p>
          <div style="margin-top: 40px; padding: 20px; background: #eff6ff; border-radius: 8px;">
            <h4 style="margin-top:0; color: #1d4ed8;">📖 मुख्य बिंदु:</h4>
            <ul style="padding-left: 20px;">
              <li>पाठ्यक्रम के सभी महत्वपूर्ण विषयों को कवर किया गया है।</li>
              <li>अतीत की घटनाओं, भौगोलिक संरचनाओं और राजनीतिक व्यवस्था का विस्तृत विश्लेषण।</li>
              <li>परीक्षा के दृष्टिकोण से महत्वपूर्ण अवधारणाओं का सरलीकरण।</li>
            </ul>
          </div>
        </div>
        <div class="footer">CPrep CTET Preparation App — ${book.file}.html</div>
      </div>
    </body>
    </html>
  `;
  const outPath = path.join(outDir, `${book.file}.html`);
  fs.writeFileSync(outPath, html);
  console.log(`Generated ${outPath}`);
}
