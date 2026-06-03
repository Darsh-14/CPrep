const fs = require('fs'); 
const path = './src/data/questions-lang.json'; 
const data = JSON.parse(fs.readFileSync(path)); 
const sanskritQs = [
  {
    id: 'LNG015', section: 'language', topic: 'sanskrit-pedagogy', difficulty: 'medium',
    question: { en: 'In the context of Sanskrit pedagogy: भाषा-अधिगमस्य कृते किं सर्वाधिकं महत्त्वपूर्णम्? (What is most important for language learning?)', hi: 'संस्कृत शिक्षाशास्त्र के संदर्भ में: भाषा-अधिगमस्य कृते किं सर्वाधिकं महत्त्वपूर्णम्? (भाषा अधिगम के लिए सबसे महत्वपूर्ण क्या है?)' },
    options: [
      { en: 'पाठ्यपुस्तकम् (Textbook)', hi: 'पाठ्यपुस्तकम् (पाठ्यपुस्तक)' },
      { en: 'व्याकरण-नियमाः (Grammar rules)', hi: 'व्याकरण-नियमाः (व्याकरण के नियम)' },
      { en: 'समृद्ध-भाषिक-परिवेशः (Rich linguistic environment)', hi: 'समृद्ध-भाषिक-परिवेशः (समृद्ध भाषिक परिवेश)' },
      { en: 'परीक्षा (Exam)', hi: 'परीक्षा (परीक्षा)' }
    ],
    correct: 2,
    explanation: { en: 'A rich linguistic environment (समृद्ध-भाषिक-परिवेशः) is the most important factor in language learning according to modern constructivist pedagogy.', hi: 'आधुनिक रचनावादी शिक्षाशास्त्र के अनुसार भाषा सीखने में समृद्ध भाषिक परिवेश (समृद्ध-भाषिक-परिवेशः) सबसे महत्वपूर्ण कारक है।' },
    tags: ['sanskrit', 'pedagogy', 'environment']
  },
  {
    id: 'LNG016', section: 'language', topic: 'sanskrit-pedagogy', difficulty: 'easy',
    question: { en: 'In Sanskrit teaching: डिस्लेक्सिया (Dyslexia) इत्यनेन कः विकारः सम्बद्धः?', hi: 'संस्कृत शिक्षण में: डिस्लेक्सिया (Dyslexia) इत्यनेन कः विकारः सम्बद्धः?' },
    options: [
      { en: 'पठन-विकारः (Reading disorder)', hi: 'पठन-विकारः (पढ़ने का विकार)' },
      { en: 'लेखन-विकारः (Writing disorder)', hi: 'लेखन-विकारः (लिखने का विकार)' },
      { en: 'गणितीय-विकारः (Mathematical disorder)', hi: 'गणितीय-विकारः (गणितीय विकार)' },
      { en: 'श्रवण-विकारः (Hearing disorder)', hi: 'श्रवण-विकारः (सुनने का विकार)' }
    ],
    correct: 0,
    explanation: { en: 'Dyslexia is specifically related to a reading disorder (पठन-विकारः). Dysgraphia is for writing, and Dyscalculia is for mathematics.', hi: 'डिस्लेक्सिया विशेष रूप से पठन विकार (पठन-विकारः) से संबंधित है। डिस्ग्राफिया लेखन के लिए है, और डिस्कैल्कुलिया गणित के लिए है।' },
    tags: ['sanskrit', 'disability', 'dyslexia']
  },
  {
    id: 'LNG017', section: 'language', topic: 'sanskrit-pedagogy', difficulty: 'medium',
    question: { en: 'In Sanskrit methodology: भाषा-शिक्षणे \'आगमन-विधिः\' (Inductive Method) इत्यस्य कः अर्थः?', hi: 'संस्कृत कार्यप्रणाली में: भाषा-शिक्षणे \'आगमन-विधिः\' (Inductive Method) इत्यस्य कः अर्थः?' },
    options: [
      { en: 'नियमात् उदाहरणं प्रति (Rule to example)', hi: 'नियमात् उदाहरणं प्रति (नियम से उदाहरण की ओर)' },
      { en: 'उदाहरणात् नियमं प्रति (Example to rule)', hi: 'उदाहरणात् नियमं प्रति (उदाहरण से नियम की ओर)' },
      { en: 'कण्ठस्थीकरणम् (Rote memorization)', hi: 'कण्ठस्थीकरणम् (रटना)' },
      { en: 'अनुवादः (Translation)', hi: 'अनुवादः (अनुवाद)' }
    ],
    correct: 1,
    explanation: { en: 'The Inductive Method (आगमन-विधिः) proceeds from specific examples to general rules (उदाहरणात् नियमं प्रति). Deductive goes from rule to example.', hi: 'आगमन विधि (आगमन-विधिः) विशिष्ट उदाहरणों से सामान्य नियमों की ओर (उदाहरणात् नियमं प्रति) बढ़ती है। निगमन विधि नियम से उदाहरण की ओर जाती है।' },
    tags: ['sanskrit', 'methodology', 'inductive']
  },
  {
    id: 'LNG018', section: 'language', topic: 'sanskrit-pedagogy', difficulty: 'easy',
    question: { en: '\'श्रवणं भाषणं पठनं लेखनम्\' इति क्रमः कस्य अस्ति?', hi: '\'श्रवणं भाषणं पठनं लेखनम्\' इति क्रमः कस्य अस्ति?' },
    options: [
      { en: 'भाषा-कौशलानाम् (Of Language Skills)', hi: 'भाषा-कौशलानाम् (भाषा कौशलों का)' },
      { en: 'व्याकरणस्य (Of Grammar)', hi: 'व्याकरणस्य (व्याकरण का)' },
      { en: 'साहित्यस्य (Of Literature)', hi: 'साहित्यस्य (साहित्य का)' },
      { en: 'छन्दसाम् (Of Metres)', hi: 'छन्दसाम् (छंदों का)' }
    ],
    correct: 0,
    explanation: { en: 'LSRW (Listening, Speaking, Reading, Writing) or (श्रवणं भाषणं पठनं लेखनम्) is the natural psychological order of developing language skills.', hi: 'LSRW (श्रवण, वाचन, पठन, लेखन) या (श्रवणं भाषणं पठनं लेखनम्) भाषा कौशल विकसित करने का प्राकृतिक मनोवैज्ञानिक क्रम है।' },
    tags: ['sanskrit', 'skills', 'lsrw']
  },
  {
    id: 'LNG019', section: 'language', topic: 'sanskrit-pedagogy', difficulty: 'medium',
    question: { en: 'प्रारम्भिक-स्तरे मातृभाषायां शिक्षणं किमर्थम् आवश्यकम्? (Why is mother tongue instruction necessary at the primary level?)', hi: 'प्रारम्भिक-स्तरे मातृभाषायां शिक्षणं किमर्थम् आवश्यकम्? (प्रारंभिक स्तर पर मातृभाषा में शिक्षण क्यों आवश्यक है?)' },
    options: [
      { en: 'यतोहि बालकाः मातृभाषाम् एव जानन्ति', hi: 'यतोहि बालकाः मातृभाषाम् एव जानन्ति (क्योंकि बच्चे केवल मातृभाषा जानते हैं)' },
      { en: 'यतोहि एतत् प्राकृतिकं वातावरणं निर्माति', hi: 'यतोहि एतत् प्राकृतिकं वातावरणं निर्माति (क्योंकि यह प्राकृतिक वातावरण का निर्माण करता है)' },
      { en: 'यतोहि अन्यभाषाः कठिनाः सन्ति', hi: 'यतोहि अन्यभाषाः कठिनाः सन्ति (क्योंकि अन्य भाषाएँ कठिन हैं)' },
      { en: 'सर्वे (All of the above)', hi: 'सर्वे (उपरोक्त सभी)' }
    ],
    correct: 1,
    explanation: { en: 'Teaching in the mother tongue creates a natural environment (प्राकृतिकं वातावरणं) that bridges the gap between home and school, making learning intuitive.', hi: 'मातृभाषा में शिक्षण एक प्राकृतिक वातावरण (प्राकृतिकं वातावरणं) बनाता है जो घर और स्कूल के बीच की खाई को पाटने का काम करता है, जिससे सीखना सहज हो जाता है।' },
    tags: ['sanskrit', 'mother-tongue', 'primary']
  }
];
data.push(...sanskritQs);
fs.writeFileSync(path, JSON.stringify(data, null, 2));
console.log('Added 5 Sanskrit questions successfully!');
