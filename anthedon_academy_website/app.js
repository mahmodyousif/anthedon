const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
$('#year').textContent=new Date().getFullYear();

// Mobile navigation
$('#menuToggle').addEventListener('click',()=>{const nav=$('#mainNav');nav.classList.toggle('open');$('#menuToggle').setAttribute('aria-expanded',nav.classList.contains('open'))});
$$('#mainNav a').forEach(a=>a.addEventListener('click',()=>{$('#mainNav').classList.remove('open');$('#menuToggle').setAttribute('aria-expanded','false')}));

// Course filtering
$$('.filter').forEach(btn=>btn.addEventListener('click',()=>{ $$('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');$$('.course-card').forEach(card=>card.classList.toggle('is-hidden',btn.dataset.filter!=='all'&&card.dataset.category!==btn.dataset.filter)); }));

// Course detail dialogs (content is authored locally; no backend dependency)
const courseInfo={
 'web-foundations':['مدخل إلى تطوير الويب','برنامج تأسيسي يعرّفك ببنية صفحات الويب وتنسيقها وإضافة التفاعل إليها.','HTML وCSS، أساسيات JavaScript، تطبيقات قصيرة ومشروع صفحة ويب.'],
 'ux-basics':['أساسيات UI/UX','مدخل عملي لفهم المستخدم وتحويل احتياجاته إلى واجهات وتجارب رقمية واضحة.','مبادئ UX، البحث المبسط، Wireframes، أساسيات تصميم الواجهات.'],
 'data-intro':['مقدمة في تحليل البيانات','برنامج تمهيدي لفهم البيانات وتنظيمها واستخراج مؤشرات أولية منها.','تنظيم البيانات، الجداول، الدوال الأساسية، قراءة الرسوم البيانية.'],
 'digital-tools':['أدوات الإنتاجية الرقمية','تعرّف على أدوات العمل الرقمي لإدارة المستندات والبيانات والعروض.','المستندات، الجداول، العروض التقديمية، مشاركة الملفات والتعاون.']
};
$$('[data-course]').forEach(btn=>btn.addEventListener('click',()=>{const item=courseInfo[btn.dataset.course];showToast(`${item[0]} — ${item[1]} المحاور: ${item[2]}`)}));

// Level assessment: short illustrative quiz per track
const tracks={
 web:{name:'البرمجة وتطوير الويب',qs:[
  ['ما الدور الأساسي للغة HTML؟',['تنسيق ألوان الصفحة','بناء هيكل ومحتوى الصفحة','إدارة قاعدة البيانات','تشغيل الخادم'],1],
  ['أي تقنية تُستخدم عادة لإضافة التفاعل إلى صفحة الويب؟',['CSS','HTML','JavaScript','SQL'],2],
  ['ما المقصود بالتصميم المتجاوب؟',['أن يعمل الموقع على أحجام شاشات مختلفة','أن يحتوي الموقع على صور كثيرة','أن تكون كل العناصر متحركة','أن يعمل الموقع دون HTML'],0],
  ['ما وظيفة Git بصورة أساسية؟',['تصميم الشعارات','إدارة وتتبع تغييرات الكود','استضافة قواعد البيانات','ضغط ملفات الصور'],1]]},
 design:{name:'التصميم وتجربة المستخدم',qs:[
  ['ما الهدف الأساسي من تجربة المستخدم UX؟',['إضافة الزخارف','جعل المنتج مفيداً وسهل الاستخدام','اختيار ألوان كثيرة','تقليل عدد الصفحات دائماً'],1],
  ['ما فائدة Wireframe؟',['تخطيط بنية وتوزيع عناصر الواجهة','كتابة كود الخادم','ضغط الصور','اختبار سرعة الإنترنت'],0],
  ['ماذا تعني قابلية الاستخدام؟',['عدد الألوان','سهولة إنجاز المستخدم لمهامه','حجم الملف','عدد الخطوط'],1],
  ['ما المقصود بالنموذج الأولي Prototype؟',['نسخة تجريبية لاختبار فكرة أو تدفق استخدام','الشعار النهائي فقط','قاعدة بيانات','ملف مضغوط'],0]]},
 data:{name:'البيانات والتحليل',qs:[
  ['ما المقصود بالبيانات؟',['حقائق أو قيم يمكن جمعها وتحليلها','تصميم واجهة فقط','لغة برمجة','نوع من الشبكات'],0],
  ['ما فائدة تنظيف البيانات؟',['زيادة حجمها','معالجة الأخطاء والتكرارات وتحسين جودتها','تغيير ألوان المخططات','حذف جميع القيم'],1],
  ['ما الغرض من المخطط البياني؟',['عرض الأنماط والمقارنات بصرياً','تشفير البيانات','إنشاء كلمة مرور','تنسيق النصوص فقط'],0],
  ['ما وظيفة Pivot Table؟',['تلخيص البيانات وتحليلها','تصميم صفحات الويب','تحرير الفيديو','إرسال البريد'],0]]},
 office:{name:'المهارات الرقمية والمكتبية',qs:[
  ['أي برنامج يُستخدم غالباً للجداول والحسابات؟',['Word','Excel','PowerPoint','Paint'],1],
  ['ما الاستخدام الأساسي للعروض التقديمية؟',['إدارة قواعد البيانات','عرض الأفكار والمعلومات بصرياً','تحرير الصوت','إدارة البريد فقط'],1],
  ['ما فائدة التخزين السحابي؟',['الوصول للملفات ومشاركتها عبر الإنترنت','زيادة دقة الشاشة','تسريع لوحة المفاتيح','إيقاف النسخ الاحتياطي'],0],
  ['ما وظيفة الصيغة في برنامج الجداول؟',['إجراء عملية حسابية أو معالجة قيمة','تغيير نظام التشغيل','إنشاء موقع','إرسال رسالة'],0]}}
};
let selectedTrack=null,questionIndex=0,answers=[];
const quizModal=$('#quizModal');
function openQuiz(track=null){quizModal.classList.add('open');quizModal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';if(track){selectTrack(track);showQuizStep('quizTrackStep');beginQuiz()}else{resetQuiz();showQuizStep('quizTrackStep')}}
function closeQuiz(){quizModal.classList.remove('open');quizModal.setAttribute('aria-hidden','true');document.body.style.overflow=''}
function showQuizStep(id){$$('.quiz-step').forEach(s=>s.classList.toggle('active',s.id===id));$('#quizProgress').style.width=id==='quizTrackStep'?'0%':id==='quizQuestionStep'?`${(questionIndex/tracks[selectedTrack].qs.length)*100}%`:'100%'}
function selectTrack(key){selectedTrack=key;$$('[data-quiz-track]').forEach(b=>b.classList.toggle('selected',b.dataset.quizTrack===key));$('#beginQuiz').disabled=false}
$$('[data-open-quiz]').forEach(b=>b.addEventListener('click',()=>openQuiz()));
$$('[data-track]').forEach(b=>b.addEventListener('click',()=>openQuiz(b.dataset.track)));
$$('[data-quiz-track]').forEach(b=>b.addEventListener('click',()=>selectTrack(b.dataset.quizTrack)));
function beginQuiz(){if(!selectedTrack)return;questionIndex=0;answers=[];renderQuestion();showQuizStep('quizQuestionStep')}
$('#beginQuiz').addEventListener('click',beginQuiz);
function renderQuestion(){const q=tracks[selectedTrack].qs[questionIndex];$('#questionCounter').textContent=`السؤال ${questionIndex+1} من ${tracks[selectedTrack].qs.length}`;$('#questionTitle').textContent=q[0];const box=$('#questionOptions');box.innerHTML='';q[1].forEach((answer,i)=>{const b=document.createElement('button');b.type='button';b.textContent=answer;if(answers[questionIndex]===i)b.classList.add('selected');b.addEventListener('click',()=>{answers[questionIndex]=i;$$('button',box).forEach(x=>x.classList.remove('selected'));b.classList.add('selected');$('#nextQuestion').disabled=false});box.appendChild(b)});$('#nextQuestion').disabled=answers[questionIndex]===undefined;$('#previousQuestion').style.visibility=questionIndex===0?'hidden':'visible';$('#nextQuestion').textContent=questionIndex===tracks[selectedTrack].qs.length-1?'عرض النتيجة ←':'التالي ←';$('#quizProgress').style.width=`${(questionIndex/tracks[selectedTrack].qs.length)*100}%`}
$('#previousQuestion').addEventListener('click',()=>{if(questionIndex>0){questionIndex--;renderQuestion()}else showQuizStep('quizTrackStep')});
$('#nextQuestion').addEventListener('click',()=>{if(answers[questionIndex]===undefined)return;if(questionIndex<tracks[selectedTrack].qs.length-1){questionIndex++;renderQuestion()}else showResult()});
function showResult(){const qs=tracks[selectedTrack].qs;const correct=qs.reduce((n,q,i)=>n+(answers[i]===q[2]?1:0),0);const percent=Math.round(correct/qs.length*100);let level,recommendation;if(percent>=75){level='مستوى متقدم مبدئياً';recommendation=`يمكنك استكشاف وحدات أكثر تقدماً ومشاريع تطبيقية في ${tracks[selectedTrack].name}. ننصح بتقييم عملي أعمق لتحديد المسار الدقيق.`}else if(percent>=50){level='مستوى متوسط مبدئياً';recommendation=`ابدأ ببرنامج تطبيقي في ${tracks[selectedTrack].name} لتعزيز المفاهيم وربطها بالممارسة.`}else{level='مستوى تأسيسي مبدئياً';recommendation=`ابدأ بالأساسيات في ${tracks[selectedTrack].name}، ثم انتقل تدريجياً إلى التمارين والمشاريع.`}$('#resultScore').textContent=`${percent}%`;$('#resultLevel').textContent=level;$('#resultSummary').textContent=`إجابات صحيحة: ${correct} من ${qs.length} في مسار ${tracks[selectedTrack].name}.`;$('#resultRecommendation').textContent=recommendation;showQuizStep('quizResultStep')}
function resetQuiz(){selectedTrack=null;questionIndex=0;answers=[];$$('[data-quiz-track]').forEach(b=>b.classList.remove('selected'));$('#beginQuiz').disabled=true;showQuizStep('quizTrackStep')}
$('#restartQuiz').addEventListener('click',()=>{resetQuiz()});$('#closeQuiz').addEventListener('click',closeQuiz);$('#resultClose').addEventListener('click',closeQuiz);quizModal.addEventListener('click',e=>{if(e.target===quizModal)closeQuiz()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&quizModal.classList.contains('open'))closeQuiz()});

// Contact interest form: front-end demonstration only; connect to an API/backend for real submissions.
$('#interestForm').addEventListener('submit',e=>{e.preventDefault();const form=e.currentTarget;if(!form.reportValidity())return;$('#formMessage').textContent='شكراً لاهتمامك! تم التحقق من البيانات محلياً. يلزم ربط النموذج بخادم لإرسال الطلب فعلياً.';form.reset()});
function showToast(message){const toast=$('#toast');toast.textContent=message;toast.classList.add('show');clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>toast.classList.remove('show'),5200)}
