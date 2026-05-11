const questions = [

  {
    q: "ถ้าคุณรู้สึกกดดัน คุณมักจะ...",
    a: [
      { text: "รีบหาวิธีแก้ปัญหา เพื่อให้ทุกอย่างกลับมาปกติโดยเร็ว", type: "bull" },
      { text: "นั่งคิดเงียบ ๆ และทบทวนว่าควรจัดการยังไง", type: "mouse" },
      { text: "คุยกับคนที่ไว้ใจ เพื่อให้ตัวเองรู้สึกดีขึ้น", type: "bear" },
      { text: "ปล่อยใจสบาย ๆ แล้วค่อยกลับมาจัดการทีหลัง", type: "eagle" }
    ]
  },

  {
    q: "เวลามีปัญหาเข้ามา คุณจะ...",
    a: [
      { text: "รีบลงมือจัดการทันที แม้จะยังคิดไม่ครบทุกอย่าง", type: "bull" },
      { text: "ใช้เวลาคิดและวิเคราะห์ก่อนตัดสินใจ", type: "mouse" },
      { text: "ลองขอความคิดเห็นหรือคำแนะนำจากคนรอบตัว", type: "bear" },
      { text: "ค่อย ๆ ดูสถานการณ์ไปก่อน แล้วค่อยหาทางออก", type: "eagle" }
    ]
  },

  {
    q: "ถ้าคุณเหนื่อยมาก ๆ คุณมักจะ...",
    a: [
      { text: "ฝืนตัวเองทำต่อ เพราะอยากให้งานหรือสิ่งที่ค้างเสร็จ", type: "bull" },
      { text: "อยู่เงียบ ๆ คนเดียว เพื่อจัดการความคิดตัวเอง", type: "mouse" },
      { text: "อยากมีใครสักคนอยู่ข้าง ๆ หรือรับฟัง", type: "bear" },
      { text: "หาอะไรผ่อนคลายทำ เพื่อให้ตัวเองสบายใจขึ้น", type: "eagle" }
    ]
  },

  {
    q: "เวลามีเรื่องให้ตัดสินใจ คุณมักจะ...",
    a: [
      { text: "ตัดสินใจค่อนข้างเร็ว เพราะไม่ชอบเสียเวลา", type: "bull" },
      { text: "คิดหลายรอบและมองหลายด้านก่อนเสมอ", type: "mouse" },
      { text: "ถามความคิดเห็นจากคนที่ไว้ใจ เพื่อความมั่นใจ", type: "bear" },
      { text: "เลือกตามความรู้สึกและสิ่งที่สบายใจที่สุด", type: "eagle" }
    ]
  },

  {
    q: "ถ้ามีคนทำให้คุณไม่สบายใจ คุณจะ...",
    a: [
      { text: "พูดตรง ๆ เพื่อให้เข้าใจกันเร็วที่สุด", type: "bull" },
      { text: "เก็บมาคิดอยู่เงียบ ๆ และทบทวนสิ่งที่เกิดขึ้น", type: "mouse" },
      { text: "รู้สึกเสียใจ แต่ไม่อยากมีปัญหากับใคร", type: "bear" },
      { text: "พยายามปล่อยผ่าน และไม่เก็บมาคิดนาน", type: "eagle" }
    ]
  },

  {
    q: "เวลาคุณเครียด คุณมักจะ...",
    a: [
      { text: "หาอะไรทำต่อทันที เพื่อไม่ให้ตัวเองหยุดคิด", type: "bull" },
      { text: "คิดทบทวนอยู่คนเดียว ว่าอะไรทำให้เครียด", type: "mouse" },
      { text: "อยากมีคนรับฟัง หรืออยู่ใกล้คนที่สบายใจ", type: "bear" },
      { text: "พักผ่อนหรือหาอะไรชิล ๆ ทำให้ตัวเองผ่อนคลาย", type: "eagle" }
    ]
  },

  {
    q: "เวลามีเรื่องใหม่เข้ามา คุณจะ...",
    a: [
      { text: "ลุยทำเลย เพราะอยากรู้ว่าจะเป็นยังไง", type: "bull" },
      { text: "ศึกษาหรือคิดก่อนเริ่มทุกครั้ง", type: "mouse" },
      { text: "ดูความคิดเห็นหรือประสบการณ์จากคนอื่นก่อน", type: "bear" },
      { text: "ลองไปเรื่อย ๆ และปรับตัวตามสถานการณ์", type: "eagle" }
    ]
  },

  {
    q: "เวลารู้สึกไม่โอเค คุณมักจะ...",
    a: [
      { text: "พยายามเข้มแข็งไว้ แม้ข้างในจะเหนื่อยมาก", type: "bull" },
      { text: "เงียบไปสักพัก เพื่ออยู่กับความคิดตัวเอง", type: "mouse" },
      { text: "อยากมีใครสักคนที่เข้าใจและรับฟัง", type: "bear" },
      { text: "หาอะไรที่ทำให้ตัวเองรู้สึกสบายใจขึ้นก่อน", type: "eagle" }
    ]
  }

];

let index = 0;
let score = {};
let selectedAnswers = [];
function showQuestion() {
  let q = questions[index];
  document.getElementById("question").innerText = q.q;

  let html = "";
  q.a.forEach(item => {
    html += `<button onclick="selectAnswer('${item.type}', this)">${item.text}</button>`;
  });

  document.getElementById("answers").innerHTML = html;
}

function selectAnswer(type, btn) {

  // จำคำตอบของข้อนี้
  selectedAnswers[index] = type;

  // เพิ่มคะแนน
  score[type] = (score[type] || 0) + 1;

  // ลบสีปุ่มเก่า
  document.querySelectorAll("#answers button")
    .forEach(b => b.classList.remove("selected"));

  // ใส่สีปุ่มที่เลือก
  btn.classList.add("selected");
}
function nextQuestion() {

  // ถ้ายังไม่ได้เลือกคำตอบ
  if (!selectedAnswers[index]) {

    alert("กรุณาเลือกคำตอบก่อน 💖");
    return;
  }

  // ไปข้อถัดไป
  index++;

  // ถ้ายังมีคำถามต่อ
  if (index < questions.length) {

    showQuestion();

  } else {

    // ตอบครบแล้ว
    showResult();

  }
}

function showResult() {
  document.querySelector(".box").style.display = "none";

  let best = Object.keys(score).reduce((a, b) =>
    score[a] > score[b] ? a : b
  );

  const animals = {

  bull: {
    name: "🐃 กระทิง",
    img: "https://hilight.kapook.com/img_cms2/user/pichaya/hot%20news/139343120.jpg",
    desc: "คุณเป็นคนมั่นใจ เด็ดขาด และชอบความท้าทาย คุณกล้าตัดสินใจ กล้าลุย และไม่ชอบเสียเวลาไปกับเรื่องที่ไม่จำเป็น เวลามีเป้าหมาย คุณมักจะจริงจังและพยายามทำให้สำเร็จให้ได้ คนรอบตัวมักมองว่าคุณเป็นคนเข้มแข็ง น่าเชื่อถือ และมีความเป็นผู้นำสูง แม้บางครั้งจะดูตรงเกินไป แต่จริง ๆ แล้วคุณเป็นคนที่จริงใจกับสิ่งที่ตัวเองคิดและรู้สึก"
  },

  eagle: {
    name: "🦅 อินทรี",
    img: "https://upload.wikimedia.org/wikipedia/commons/7/7a/The_Bald_Eagle_By_Carole_Robertson.jpg",
    desc: "คุณเป็นคนที่รักอิสระ มีวิสัยทัศน์ และมองภาพรวมเก่ง คุณชอบคิดอะไรใหม่ ๆ และไม่ชอบถูกจำกัดด้วยกรอบเดิม ๆ คุณมีความมั่นใจในตัวเองสูง และมักมองหาโอกาสใหม่อยู่เสมอ คนรอบตัวมักรู้สึกว่าคุณเป็นคนมีเสน่ห์ น่าติดตาม และมีพลังบางอย่างที่ทำให้คนอยากฟังความคิดเห็นของคุณ"
  },

  mouse: {
    name: "🐭 หนู",
    img: "https://inwfile.com/s-ce/5qvohe.jpg",
    desc: "คุณเป็นคนละเอียด รอบคอบ และใส่ใจกับรายละเอียดเล็ก ๆ น้อย ๆ ได้ดีมาก คุณไม่ชอบความผิดพลาดและมักคิดก่อนลงมือเสมอ เวลาทำอะไรคุณจะตั้งใจและพยายามทำให้ออกมาดีที่สุด คนรอบตัวอาจมองว่าคุณเงียบหรือคิดเยอะ แต่จริง ๆ แล้วคุณเป็นคนที่รับผิดชอบสูงและน่าไว้ใจมาก"
  },

  bear: {
    name: "🐻 หมี",
    img: "https://www.tnnthailand.com/static/2025/5e8965a0-fd0f-4c0e-a282-a83769883ab2.webp",
    desc: "คุณเป็นคนอบอุ่น ใจดี และให้ความสำคัญกับความสัมพันธ์มาก คุณชอบความมั่นคงและไม่ชอบความขัดแย้ง เวลาคนรอบตัวมีปัญหา คุณมักเป็นคนที่คอยรับฟังและช่วยเหลือเสมอ คุณอาจไม่ใช่คนที่ชอบเป็นจุดเด่นที่สุด แต่เป็นคนที่ทำให้คนอื่นรู้สึกสบายใจและปลอดภัยเวลาอยู่ใกล้"
  }

};

  document.getElementById("result").innerText = animals[best].name;

  document.getElementById("resultDetail").innerHTML = `
    <div class="result-card">
      <img src="${animals[best].img}">
      <div class="result-title">${animals[best].name}</div>
      <div class="result-desc">${animals[best].desc}</div>
      <button class="btn-restart" onclick="restartQuiz()">
  เล่นอีกครั้ง
</button>
    </div>
  `;
}

showQuestion();
function startQuiz() {

  document.getElementById("cover").style.display = "none";

  document.querySelector(".box").style.display = "block";

  index = 0;

  showQuestion();
}