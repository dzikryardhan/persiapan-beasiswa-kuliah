/* Data konten Persiapan Beasiswa Kuliah. Dibaca oleh app.js. Fakta TOEFL ITP: ets.org/toefl/itp (test-content, scoring). */
const Q=(q,o,a,e)=>({q,o,a,e});
// Soal "Written Expression": bagian bergaris bawah ditulis [[...]], urut A–D. a = indeks bagian yang salah.
const ERR=(s,a,e)=>{const parts=[];let i=0;const q=s.replace(/\[\[(.+?)\]\]/g,(_,t)=>{parts.push(t);return '['+'ABCD'[i++]+'] '+t});return Q(q,parts,a,e)};

const WORDS=[
['analyze','menganalisis','Researchers analyze how audiences respond to political ads.'],
['assume','menganggap, mengasumsikan','We assume that viewers read the full caption.'],
['audience','khalayak','The campaign targets a young audience.'],
['bias','bias, kecenderungan berat sebelah','The report shows bias against rural communities.'],
['campaign','kampanye','The health campaign reached two million people.'],
['channel','saluran','Radio remains an important channel in remote areas.'],
['concept','konsep','Agenda setting is a key concept in media studies.'],
['consent','persetujuan','Participants gave written consent before the interview.'],
['context','konteks','You must read the quote in its full context.'],
['contribute','berkontribusi','Volunteers contribute to local literacy programs.'],
['credible','dapat dipercaya','Journalists need credible sources.'],
['criteria','kriteria (jamak)','The criteria for selection are clearly stated.'],
['derive','bersumber dari, memperoleh','The theory derives from early studies of propaganda.'],
['distribute','menyebarkan, membagikan','They distribute the survey through social media.'],
['emphasize','menekankan','The speaker emphasized the need for evidence.'],
['engagement','keterlibatan','Engagement rises when posts include short videos.'],
['enhance','meningkatkan','Training can enhance public speaking skills.'],
['ensure','memastikan','Editors ensure that every claim is checked.'],
['evaluate','mengevaluasi','We evaluate the program every six months.'],
['evidence','bukti','There is little evidence that the rumor is true.'],
['factor','faktor','Trust is a major factor in news consumption.'],
['framework','kerangka kerja','The study uses a framework from communication theory.'],
['impact','dampak','The film had a strong impact on viewers.'],
['implement','menerapkan','The school will implement a new media literacy course.'],
['indicate','menunjukkan','The data indicate a rise in online news use.'],
['influence','memengaruhi','Peers influence what teenagers share online.'],
['interpret','menafsirkan','Readers interpret the same headline in different ways.'],
['issue','isu, masalah','Privacy is an important issue today.'],
['literacy','literasi','Digital literacy helps people spot false information.'],
['mislead','menyesatkan','The title may mislead readers.'],
['misinformation','misinformasi','Schools should teach students to recognize misinformation.'],
['narrative','narasi','The documentary tells a narrative of change.'],
['outreach','penjangkauan, penyuluhan','Our outreach program visits rural schools.'],
['perspective','sudut pandang','Each guest offered a different perspective.'],
['persuade','membujuk','Good speakers persuade with stories and facts.'],
['policy','kebijakan','The new policy limits political advertising.'],
['primary','utama, primer','Primary data come from interviews.'],
['process','proses','Writing is a process, not a single step.'],
['require','mensyaratkan','The scholarship requires two recommendation letters.'],
['reliable','andal','Reliable data support strong arguments.'],
['significant','signifikan, bermakna','There was a significant increase in attendance.'],
['stakeholder','pemangku kepentingan','Every stakeholder joined the discussion.'],
['strategy','strategi','A clear strategy guides the campaign.'],
['sustain','mempertahankan','It is hard to sustain interest in long videos.'],
['theory','teori','Theory explains why media effects differ.'],
['transparent','transparan','Platforms should be transparent about their algorithms.'],
['trend','tren','The trend shows a shift to short video.'],
['vary','bervariasi','Reading habits vary across age groups.'],
['viral','viral','The clip went viral within a day.'],
['access','akses; mengakses','Many villages still lack access to stable internet.'],
['accurate','akurat','An accurate report checks every number.'],
['acquire','memperoleh','Students acquire new vocabulary by reading widely.'],
['adapt','menyesuaikan diri','Speakers adapt their message to the audience.'],
['advocate','mengadvokasi; pendukung','She advocates for safer online spaces.'],
['aspect','aspek','Tone is an important aspect of public speaking.'],
['assess','menilai','Teachers assess progress with short quizzes.'],
['attitude','sikap','Public attitude toward the policy changed quickly.'],
['authority','otoritas, pihak berwenang','Local authorities approved the broadcast.'],
['capacity','kapasitas','The hall has a capacity of two hundred.'],
['clarify','memperjelas','Please clarify what you mean by "engagement".'],
['collaborate','berkolaborasi','Writers and designers collaborate on each issue.'],
['complex','rumit, kompleks','Climate communication is a complex task.'],
['comprehensive','menyeluruh','The report gives a comprehensive review of the field.'],
['conduct','melaksanakan (penelitian)','They conducted forty interviews in three cities.'],
['conflict','konflik','The documentary explores conflict between neighbors.'],
['consequence','akibat','Spreading rumors can have serious consequences.'],
['consistent','konsisten','A consistent message builds trust.'],
['constraint','kendala','Time is the main constraint for the project.'],
['construct','membangun, menyusun','Writers construct arguments from evidence.'],
['contrast','kontras, perbedaan','The two campaigns are in sharp contrast.'],
['controversy','kontroversi','The ad caused controversy online.'],
['convey','menyampaikan','Images can convey emotion without words.'],
['coordinate','mengoordinasikan','Volunteers coordinate the event schedule.'],
['core','inti','Honesty is the core of good journalism.'],
['cultural','budaya (adj.)','Cultural differences affect how people read gestures.'],
['define','mendefinisikan','First, define the key terms in your essay.'],
['demonstrate','memperlihatkan, membuktikan','The study demonstrates a link between sleep and memory.'],
['dominant','dominan','Video is now the dominant form of online content.'],
['element','unsur','Story is the main element of a good speech.'],
['emerge','muncul','New platforms emerge every few years.'],
['ethical','etis','Reporters face ethical choices every day.'],
['exclude','mengecualikan','The survey excluded people under eighteen.'],
['expose','memaparkan; membongkar','Children are exposed to ads from an early age.'],
['feature','fitur; menampilkan','The app features a simple search tool.'],
['focus','fokus','The course focuses on writing for the web.'],
['generate','menghasilkan','Good headlines generate curiosity.'],
['identify','mengidentifikasi','Readers can identify bias by checking the sources.'],
['illustrate','mengilustrasikan','The chart illustrates the rise in mobile use.'],
['incorporate','memasukkan, menggabungkan','She incorporated feedback into the second draft.'],
['infer','menyimpulkan','From the tone, we can infer that he was angry.'],
['initiative','inisiatif, prakarsa','The reading initiative began in one village.'],
['integrate','mengintegrasikan','The course integrates theory and practice.'],
['interact','berinteraksi','Viewers interact with the host through live chat.'],
['investigate','menyelidiki','Journalists investigate claims before publishing.'],
['involve','melibatkan','The project involves local leaders.'],
['justify','membenarkan, menjustifikasi','You must justify every choice in your method.'],
['maintain','mempertahankan; menyatakan','The author maintains that the data are reliable.'],
['mechanism','mekanisme','Fact-checking is a mechanism against false news.'],
['medium','medium (jamak: media)','Radio is a powerful medium in rural areas.'],
['monitor','memantau','Staff monitor comments for hate speech.'],
['motivation','motivasi','Motivation grows when goals are clear.'],
['network','jaringan','Alumni networks help graduates find work.'],
['norm','norma','Social norms shape what people post online.'],
['objective','tujuan; objektif','The objective of the workshop is to improve writing.'],
['obtain','memperoleh','Researchers obtained permission from the school.'],
['occur','terjadi','Most errors occur in the first draft.'],
['participate','berpartisipasi','Over 300 students participated in the contest.'],
['pattern','pola','The data show a clear pattern of growth.'],
['perceive','menanggapi, mempersepsikan','Audiences perceive confident speakers as more credible.'],
['potential','potensi','The program has the potential to reach millions.'],
['predict','memprediksi','Experts predict that video will keep growing.'],
['principle','prinsip','Accuracy is the first principle of reporting.'],
['promote','mempromosikan, mendorong','The campaign promotes healthy eating.'],
['regulate','mengatur','Governments regulate advertising to protect children.'],
['rely','bergantung','Many people rely on social media for news.'],
['represent','mewakili, menggambarkan','The poster represents the unity of the community.'],
['resource','sumber daya','Libraries are a free resource for students.'],
['respond','menanggapi','Audiences respond to stories more than to statistics.'],
['restrict','membatasi','The rule restricts the use of phones in class.'],
['reveal','mengungkap','The survey revealed a gap in digital skills.'],
['scope','cakupan','The scope of the study is limited to three provinces.'],
['specific','spesifik','Give a specific example to support your point.'],
['summarize','meringkas','Summarize the passage in two sentences.'],
['tendency','kecenderungan','People have a tendency to share exciting headlines.'],
['tone','nada','The tone of the letter was polite but firm.'],
['transform','mengubah secara mendasar','Smartphones transformed the way we read news.'],
['valid','sahih, valid','A valid argument rests on solid evidence.'],
['widespread','tersebar luas','Widespread rumors can damage a reputation.']
];

const GR=[
Q(`The committee ____ all applications last week.`,['reviewed','reviews','has review','reviewing'],0,`"Last week" menandakan waktu lampau: simple past.`),
Q(`Each of the candidates ____ a recommendation letter.`,['has','have','are having','having'],0,`"Each of" diikuti kata kerja tunggal.`),
Q(`If I had more time, I ____ the essay again.`,['will revise','would revise','would have revised','revised'],1,`Conditional tipe 2 (pengandaian sekarang): if + past, would + verb.`),
Q(`The results ____ in the journal next month.`,['will publish','will be published','are publishing','published'],1,`Hasil "diterbitkan": passive future, will be + V3.`),
Q(`She is the researcher ____ study won the award.`,['who','whose','whom','which'],1,`"Whose" menunjukkan kepemilikan (studinya).`),
Q(`The more you practice, ____ you become.`,['the confident','the more confident','more confident','most confident'],1,`Pola the + comparative, the + comparative.`),
Q(`He suggested ____ the interview twice.`,['to practice','practicing','practice','practiced'],1,`"Suggest" diikuti gerund (V-ing).`),
Q(`Neither the speakers nor the host ____ ready.`,['were','are','is','be'],2,`Dengan neither...nor, kata kerja mengikuti subjek terdekat (the host, tunggal).`),
Q(`The campaign was designed to inform, to engage, and ____ the public.`,['persuading','to persuade','persuaded','persuasion'],1,`Parallel structure: to inform, to engage, to persuade.`),
Q(`She has lived in Jakarta ____ she was born.`,['since','for','during','from'],0,`"Since" + klausa titik awal waktu, dipakai dengan present perfect.`),
Q(`____ the heavy rain, the event continued.`,['Although','Despite','However','Because'],1,`"Despite" diikuti frasa kata benda. "Although" butuh klausa.`),
Q(`Rarely ____ such a clear explanation.`,['I have heard','have I heard','I heard','did I heard'],1,`Kata negatif di awal kalimat memicu inversi: have I heard.`),
Q(`The information ____ useful for my research.`,['were','are','is','have been'],2,`"Information" tidak terhitung, kata kerja tunggal.`),
Q(`By the time we arrived, the presentation ____.`,['already started','had already started','has already started','was already start'],1,`Dua peristiwa lampau: yang lebih dulu memakai past perfect.`),
Q(`The professor asked me ____ I had finished the draft.`,['that','whether','what','which'],1,`Pertanyaan ya/tidak dalam kalimat tidak langsung memakai whether/if.`),
Q(`This is ____ interesting article I have read this year.`,['more','most','the most','the more'],2,`Superlatif kata sifat panjang: the most + adjective.`),
Q(`We have worked on this project ____ 2024.`,['for','since','during','at'],1,`"Since" + titik waktu tertentu.`),
Q(`The surveys ____ collected over six months.`,['was','were','is','has'],1,`"Surveys" jamak, passive past: were collected.`),
Q(`It is important that every student ____ the rules.`,['follows','follow','following','followed'],1,`Setelah "it is important that", dipakai bentuk dasar (subjunctive).`),
Q(`I look forward to ____ from you.`,['hear','hearing','heard','be hearing'],1,`"Look forward to" diikuti gerund karena "to" adalah preposisi.`),
Q(`The number of applicants ____ increased this year.`,['have','has','are','were'],1,`"The number of" diikuti kata kerja tunggal ("a number of" yang jamak).`),
Q(`____ the film ended, the audience applauded.`,['When','During','Despite','Because of'],0,`Butuh konjungsi yang membuka klausa: When.`),
Q(`The reporter, along with her editors, ____ the story.`,['check','checks','are checking','have checked'],1,`Subjek "reporter"; frasa "along with" tidak mengubah subjek.`),
Q(`If the speaker ____ earlier, we would have heard the whole talk.`,['arrives','arrived','had arrived','would arrive'],2,`Conditional tipe 3: if + past perfect, would have + V3.`),
Q(`Not only ____ the exam, but she also won a prize.`,['she passed','did she pass','she did pass','passed she'],1,`Not only di awal kalimat memicu inversi: did she pass.`),
Q(`The book ____ I borrowed from the library is very useful.`,['who','what','that','whose'],2,`Penjelas benda: that atau which.`),
Q(`He is interested ____ studying media policy.`,['on','at','in','for'],2,`Kolokasi tetap: interested in.`),
Q(`The article is ____ than I expected.`,['more long','longer','longest','the longer'],1,`Kata sifat pendek memakai -er untuk perbandingan.`),
Q(`She is used to ____ before large audiences.`,['speak','speaking','spoken','have spoken'],1,`"Be used to" + gerund (terbiasa).`),
Q(`The lecture was so ____ that students asked for more.`,['bored','boring','interesting','interest'],2,`Kata sifat yang maknanya positif: interesting. "Bored" berarti merasa bosan, bukan menyebabkan.`),
Q(`I wish I ____ more vocabulary now.`,['know','knew','had known','would know'],1,`Pengandaian sekarang setelah wish: past (knew).`),
Q(`The teacher made the students ____ the passage twice.`,['to read','reading','read','to reading'],2,`"Make" + objek + verba dasar tanpa to.`),
Q(`There ____ several reasons for the delay.`,['is','are','was being','has'],1,`"Reasons" jamak setelah there.`),
Q(`The workshop, ____ lasted three hours, was free.`,['who','which','what','whose'],1,`Klausa nonrestriktif untuk benda memakai which.`),
Q(`She apologized for ____ late.`,['be','being','been','to be'],1,`Preposisi for + gerund.`),
Q(`Hardly had the lecture begun ____ the projector failed.`,['than','when','then','that'],1,`Pola hardly...when (juga scarcely...when; no sooner...than).`),
Q(`Both the design ____ the message need improvement.`,['or','nor','and','but'],2,`Pola both...and.`),
Q(`The sign told us ____ in the lab.`,['not eating','not to eat','do not eat',"don't eating"],1,`Told + objek + (not) to + verba dasar.`),
Q(`____ of the two proposals was approved.`,['Both','Neither','None','All'],1,`Neither + kata kerja tunggal untuk dua pilihan.`),
Q(`It took her an hour ____ the form.`,['filling','to fill','filled','fill'],1,`It takes/took + waktu + to + verba.`),
Q(`Students are required ____ a draft before the meeting.`,['submit','to submit','submitting','submitted'],1,`Be required + to + verba dasar.`),
Q(`The data ____ that most users prefer short videos.`,['suggests','suggest','is suggesting','has suggested'],1,`Dalam tulisan akademik, data diperlakukan jamak: suggest.`),
Q(`I would rather you ____ the report today.`,['finish','finished','will finish','finishing'],1,`Would rather + subjek baru + past (untuk saat ini).`),
Q(`He speaks English as ____ as his teacher does.`,['fluent','more fluent','fluently','fluency'],2,`Kata keterangan cara untuk kata kerja: as fluently as.`),
Q(`She has ____ experience in community media.`,['a little','a few','many','several'],0,`"Experience" tak terhitung: a little (sedikit tapi ada).`),
Q(`The candidate ____ I met yesterday is from Medan.`,['whom','whose','which','what'],0,`Objek orang dalam klausa relatif: whom (atau who/that).`),
Q(`By next June, she ____ her thesis proposal.`,['will finish','will have finished','finishes','has finished'],1,`Future perfect untuk tenggat di masa depan.`),
Q(`Please remind me ____ the form tomorrow.`,['bring','to bring','bringing','brought'],1,`Remind + objek + to + verba dasar.`),
Q(`The room was ____ crowded that we left.`,['such','so','too','very'],1,`So + adjective + that.`),
Q(`He is ____ honest person that everyone trusts him.`,['so','such an','such','too'],1,`Such + a/an + adj + noun + that.`),
Q(`The lecture was recorded ____ students could review it.`,['so that','in spite of','because of','unless'],0,`So that menyatakan tujuan.`),
Q(`I don't know where ____.`,['is the library','the library is','is library the','does the library is'],1,`Klausa tidak langsung memakai urutan kalimat biasa.`),
Q(`She said she ____ the test the day before.`,['takes','took','had taken','will take'],2,`Reported speech: lampau yang lebih awal jadi past perfect.`),
Q(`Everyone in the audience ____ asked to turn off their phones.`,['was','were','are','have been'],0,`"Everyone" tunggal; passive lampau: was asked.`),
Q(`She ____ in community media for five years.`,['works','has worked','is working','will work'],1,`"For five years" dengan kegiatan yang berlanjut: present perfect.`)
];

const ER=[
ERR(`The [[number]] of students [[have]] [[increased]] [[rapidly]] this year.`,1,`"The number of" bersubjek tunggal: has increased.`),
ERR(`[[Despite]] [[of]] the rain, the [[speaker]] [[arrived]] on time.`,1,`Despite tidak diikuti of. Pakai "despite the rain" atau "in spite of the rain".`),
ERR(`She [[suggested]] [[to]] [[use]] a [[simpler]] title.`,1,`Suggest diikuti gerund: suggested using.`),
ERR(`The [[informations]] in the report [[are]] [[based]] on [[recent]] data.`,0,`"Information" tidak terhitung dan tak berbentuk jamak.`),
ERR(`Every [[student]] [[are]] [[required]] to [[submit]] a draft.`,1,`Every + kata benda tunggal: is required.`),
ERR(`The professor [[as well as]] his assistants [[are]] [[preparing]] the [[exam]].`,1,`Subjek "professor" tunggal: is preparing.`),
ERR(`He [[has]] [[worked]] here [[since]] [[three years]].`,2,`Since butuh titik waktu. Untuk durasi: for three years.`),
ERR(`The new [[law]] is [[more strict]] [[than]] the [[old one]].`,1,`Kata sifat pendek: stricter than.`),
ERR(`[[Because]] the [[heavy]] traffic, we [[were late]] [[to class]].`,0,`Because + klausa. Dengan frasa kata benda pakai because of.`),
ERR(`The [[teacher]] asked the students [[not]] [[talking]] [[during]] the test.`,2,`Ask + objek + (not) to + verba: not to talk.`),
ERR(`[[Writing]] a good essay [[require]] [[patience]] and [[practice]].`,1,`Subjek gerund tunggal: requires.`),
ERR(`The [[most]] [[better]] way to learn [[vocabulary]] is to [[read]] daily.`,1,`Superlatif dari good: the best way.`),
ERR(`She [[is]] [[used]] to [[work]] [[late]] at night.`,2,`Be used to + gerund: working.`),
ERR(`If he [[will]] [[arrive]] on time, we [[can]] start [[at nine]].`,0,`Klausa if untuk kondisi nyata memakai present: if he arrives.`),
ERR(`The [[reason]] [[why]] he failed [[is because]] he [[did not study]].`,2,`Hindari reason ... because. Pakai "is that he did not study".`),
ERR(`[[Neither]] the director [[nor]] the actors [[was]] [[present]].`,2,`Kata kerja mengikuti subjek terdekat (actors): were.`),
ERR(`The [[book]] [[which]] [[I read it]] last week was [[excellent]].`,2,`Objek sudah diwakili which; jangan ulang "it": I read last week.`),
ERR(`[[Although]] she was tired, [[but]] she [[finished]] [[the report]].`,1,`Although dan but tidak dipakai bersama dalam satu kalimat.`),
ERR(`The [[speech]] was [[so]] [[bored]] that many [[people]] left.`,2,`Penyebab perasaan memakai -ing: boring.`),
ERR(`[[Many]] of the [[advice]] [[given]] by the [[mentor]] was useful.`,0,`Advice tidak terhitung: much of the advice.`),
ERR(`He [[prefers]] [[reading]] books [[than]] [[watching]] videos.`,2,`Prefer ... to ...: prefers reading books to watching videos.`),
ERR(`The [[children]] [[was]] [[playing]] [[outside]].`,1,`Children jamak: were playing.`),
ERR(`I [[look forward]] [[to meet]] you [[at]] the [[conference]].`,1,`Look forward to + gerund: to meeting.`),
ERR(`She [[speaks]] English [[very good]], but [[her]] grammar [[needs work]].`,1,`Kata keterangan untuk speaks: very well.`),
ERR(`The [[film]] [[that]] we saw [[last night]] [[were]] impressive.`,3,`Subjek film tunggal: was impressive.`)
];

const RD=[
{t:'Media Literacy',x:`Media literacy is the ability to access, analyze, and create messages in many forms. In the past, people received news from a few television channels and newspapers. Today, anyone with a phone can publish information, and much of it spreads before anyone checks it. Researchers argue that this change has made evaluation skills more important than access. Readers who ask who wrote a message, why it was written, and what evidence supports it are less likely to share false claims. Several schools have added short lessons on source checking, but teachers say that one lesson is not enough. Students need regular practice with real examples to build the habit.`,qs:[
Q(`What is the passage mainly about?`,['The history of television','The growing importance of evaluating information','How to publish news with a phone','Why newspapers disappeared'],1,`Inti teks: evaluasi informasi makin penting dibanding akses.`),
Q(`Which readers are less likely to share false claims?`,['Those who read only newspapers','Those who question the author, purpose, and evidence','Those who use phones less','Those who share quickly'],1,`Kalimat kelima menyebut pembaca yang menanyakan penulis, tujuan, dan bukti.`),
Q(`What do teachers say about short lessons on source checking?`,['They are enough','They need regular practice to work','They are too difficult','They should replace news'],1,`Guru menyatakan satu pelajaran tidak cukup; siswa butuh latihan rutin.`),
Q(`The word "evaluation" is closest in meaning to:`,['judgment of quality','publication','entertainment','distribution'],0,`Evaluation = penilaian kualitas.`)]},
{t:'Learning to Speak in Public',x:`Many people feel nervous before speaking to a group, yet nervousness is not always a weakness. Studies of experienced speakers show that they also feel anxious, but they prepare in ways that turn that energy into focus. They practice aloud, not silently, because spoken practice reveals problems that reading does not. They also organize their talk around one central message and a few clear examples, so listeners can follow without notes. Finally, they ask for feedback from a trusted listener after each practice. Over time, these habits reduce fear and improve clarity. Beginners often assume that talent decides success, but the research suggests that routine matters more.`,qs:[
Q(`What do experienced speakers do with their nervous energy?`,['They ignore it','They turn it into focus','They avoid audiences','They memorize every word'],1,`Teks menyatakan mereka mengubah energi itu menjadi fokus.`),
Q(`Why do speakers practice aloud?`,['It is faster','It reveals problems that silent reading does not','It removes the need for feedback','It makes the talk longer'],1,`Latihan lisan menunjukkan masalah yang tidak terlihat saat membaca.`),
Q(`The author suggests that success in speaking depends mostly on:`,['talent','routine','luck','age'],1,`Kalimat terakhir: routine matters more.`),
Q(`The word "central" is closest in meaning to:`,['main','distant','new','simple'],0,`Central message = pesan utama.`)]},
{t:'Community Radio',x:`Community radio stations are small, local broadcasters run largely by volunteers. Unlike large commercial networks, they do not depend on advertising for most of their income, so they can serve topics that bigger stations often ignore, such as local farming advice, village meetings, and regional languages. In places where internet access is weak, a battery radio may be the only way for residents to hear emergency warnings. Critics note that volunteer stations often struggle to pay for equipment and training. Supporters respond that the trust listeners feel toward a familiar local voice is something no national network can easily copy. Recent studies suggest that stations which train young presenters are more likely to survive for more than a decade.`,qs:[
Q(`How do community stations differ from commercial networks?`,['They broadcast only in English','They rely less on advertising income','They have larger budgets','They avoid local topics'],1,`Teks: tidak bergantung pada iklan untuk sebagian besar pendapatan.`),
Q(`Why can a radio be important where the internet is weak?`,['It plays music all day','It can deliver emergency warnings','It is cheaper than a phone','It has more channels'],1,`Radio baterai bisa jadi satu-satunya cara mendengar peringatan darurat.`),
Q(`According to supporters, what can national networks NOT easily copy?`,['Equipment quality',`Listeners' trust in a local voice`,'Advertising income','News speed'],1,`Pendukung menekankan kepercayaan pendengar pada suara lokal.`),
Q(`Which stations are more likely to last over ten years?`,['Those with big sponsors','Those that train young presenters','Those that avoid volunteers','Those that play only music'],1,`Kalimat terakhir menyebut stasiun yang melatih penyiar muda.`),
Q(`The word "ignore" is closest in meaning to:`,['pay no attention to','listen carefully to','repeat often','carefully explain'],0,`Ignore = mengabaikan.`)]},
{t:'Fact-Checking and Speed',x:`Fact-checkers face a basic problem: a false claim usually travels faster than its correction. A rumor can be shared thousands of times in an hour, while a careful check may take a day. To narrow the gap, some newsrooms now prepare short, ready-made explanations about common false claims, which they can publish within minutes when a similar rumor appears. Others work with schools to teach students simple habits, such as reading beyond the headline and searching for the original source. However, researchers warn that corrections do not always change minds, especially when a claim matches what people already believe. For this reason, many experts argue that prevention, not correction, is the most effective strategy, and that it must begin long before a rumor starts.`,qs:[
Q(`What problem do fact-checkers face?`,['Rumors are too short','False claims spread faster than corrections','Newsrooms have too many readers','Headlines are too long'],1,`Kalimat pertama: klaim palsu menyebar lebih cepat daripada koreksinya.`),
Q(`What do some newsrooms prepare in advance?`,['Longer investigations','Short explanations of common false claims','Lists of readers','New headlines'],1,`Penjelasan siap pakai tentang klaim palsu yang umum.`),
Q(`According to researchers, corrections often fail when:`,['they are too early','a claim matches existing beliefs','they use short sentences','schools publish them'],1,`Koreksi tak selalu mengubah pikiran saat klaim sesuai keyakinan awal.`),
Q(`The author most likely agrees that:`,['prevention is more effective than correction','rumors cannot be stopped','schools should stop teaching media skills','fact-checking is unnecessary'],0,`Penutup menekankan pencegahan sebagai strategi paling efektif.`)]}
];

// dlg:1 = percakapan dua suara (lines: [pembicara, kalimat]); x = monolog
const LS=[
{t:'Percakapan 1',dlg:1,lines:[['M',`Did you finish the survey for Professor Hadi?`],['W',`I'm still working on the last section. I thought it was due on Friday.`],['M',`It was moved up to Wednesday.`]],qs:[Q(`What does the man imply?`,['The deadline has changed','The survey was canceled','The woman already finished','Friday is a holiday'],0,`"Moved up to Wednesday" berarti tenggat dimajukan.`)]},
{t:'Percakapan 2',dlg:1,lines:[['W',`I can't believe how long the line at the registrar is.`],['M',`Why not come back tomorrow? It's usually empty in the morning.`]],qs:[Q(`What does the man suggest?`,['Waiting in line','Coming back at another time','Calling the registrar','Skipping the form'],1,`"Come back tomorrow" = datang di waktu lain.`)]},
{t:'Percakapan 3',dlg:1,lines:[['M',`Would you mind turning down the music? I'm trying to record my presentation.`],['W',`Oh, sorry. I didn't realize anyone was home.`]],qs:[Q(`What will the woman probably do?`,['Leave the house','Lower the volume','Help record the talk','Ask him to leave'],1,`Dia diminta mengecilkan musik; ia minta maaf.`)]},
{t:'Percakapan 4',dlg:1,lines:[['W',`Are you going to apply for the scholarship?`],['M',`I would if my English test score were higher.`]],qs:[Q(`What does the man mean?`,['His score is high enough','He will not apply for now','He already applied','He forgot the deadline'],1,`Conditional tipe 2: kenyataannya skor belum cukup, jadi belum mendaftar.`)]},
{t:'Percakapan 5',dlg:1,lines:[['M',`This article is so long. Do you think we need to read all of it?`],['W',`The professor only assigned the first two sections.`]],qs:[Q(`What does the woman imply?`,['The article is not useful','Only part of it is required','They should read it twice','The professor canceled class'],1,`"Only the first two sections" = hanya sebagian yang wajib.`)]},
{t:'Percakapan 6',dlg:1,lines:[['W',`I heard you got the internship at the radio station.`],['M',`Not yet. They're still interviewing people.`]],qs:[Q(`What does the man mean?`,['He was rejected','He has not been chosen yet','He refused the job','He works at the station now'],1,`"Not yet" dan "still interviewing" = belum diputuskan.`)]},
{t:'Percakapan 7',dlg:1,lines:[['M',`Could you help me edit my essay tonight?`],['W',`I'd love to, but I have a group meeting until nine.`]],qs:[Q(`What does the woman mean?`,['She cannot help early tonight','She dislikes editing','She will skip the meeting','She finished the essay'],0,`Ia sibuk sampai pukul sembilan.`)]},
{t:'Percakapan 8',dlg:1,lines:[['W',`That was the most boring lecture I've ever attended.`],['M',`Tell me about it. I almost fell asleep.`]],qs:[Q(`What does the man mean?`,['He enjoyed the lecture','He agrees with the woman','He missed the lecture','He wants to ask a question'],1,`"Tell me about it" = setuju sepenuhnya.`)]},
{t:'Pengumuman kampus',x:`Good morning, everyone. This is an announcement from the Graduate Office. The workshop on scholarship essays will be held on Thursday at two o'clock in Room 305, not in the main hall as announced earlier. Participants should bring a draft of their essay and a laptop if possible. The workshop will last two hours, and a short break will be given in the middle. Registration closes tomorrow at noon, and only thirty seats are available.`,qs:[
Q(`Where will the workshop be held?`,['The main hall','Room 305','The library','Room 503'],1,`Lokasi dipindah ke Room 305.`),
Q(`What should participants bring?`,['A recommendation letter','A draft of their essay','Their transcript','A printed certificate'],1,`Mereka diminta membawa draf esai.`),
Q(`When does registration close?`,['Today at two','Tomorrow at noon','Thursday morning','Next week'],1,`Registrasi ditutup besok siang.`)]},
{t:'Kuliah: agenda setting',x:`Today we will talk about agenda setting. This theory says that the media may not tell people what to think, but it does influence what they think about. When a news outlet gives a topic a lot of coverage, audiences tend to see that topic as more important. For example, if several channels report on traffic every night, viewers may rank traffic as a major problem, even if other issues are equally serious. Researchers first tested this idea during an election campaign, comparing news coverage with voters' opinions. They found a strong match between the two.`,qs:[
Q(`According to the theory, what do the media influence?`,['What people think about','What people must believe','Who people vote for','How people speak'],0,`Media memengaruhi topik yang dipikirkan, bukan apa yang harus dipikirkan.`),
Q(`Why might viewers rank traffic as a major problem?`,['It is the most serious issue','Channels report on it repeatedly','Traffic is new','Voters demanded it'],1,`Liputan berulang membuat topik tampak penting.`),
Q(`How did researchers test the idea?`,['By interviewing editors',`By comparing news coverage with voters' opinions`,'By banning news','By surveying students'],1,`Mereka membandingkan liputan dengan opini pemilih.`)]},
{t:'Kuliah: framing',x:`Let's turn to framing. A frame is the way a story is presented: which facts are emphasized, which words are chosen, and which causes and solutions are suggested. Imagine two reports about the same school budget cut. One describes it as a necessary saving, while the other calls it a loss for children. The facts are the same, yet readers may react quite differently. Researchers say that frames work best when they match ideas people already hold. For your assignment next week, choose one news event and compare how two outlets frame it. Use at least three examples of word choice.`,qs:[
Q(`What is a frame, according to the speaker?`,['A news photograph','The way a story is presented','A kind of budget','A type of survey'],1,`Frame = cara cerita disajikan: fakta, kata, sebab, solusi.`),
Q(`Why might readers react differently to the two reports?`,['The facts are different','The reports use different frames','One report is longer','One report has photos'],1,`Fakta sama, bingkainya berbeda.`),
Q(`What is the assignment?`,['Write a budget','Compare how two outlets frame one event','Interview a journalist','Record a radio show'],1,`Tugas: bandingkan dua media dengan tiga contoh pilihan kata.`)]}
];

const WP=[
`Some people say social media improves communication; others say it harms real conversation. Which view do you support? Give reasons and examples.`,
`Should universities require every student to take a public speaking course? Explain your opinion.`,
`Describe a person or program that inspired you to study communication. Explain how it changed you.`,
`Some governments regulate online content to limit false information. Is this a good idea? Why or why not?`,
`Why do you want to pursue a master's degree, and how will you use it to benefit your community?`,
`Is it better to learn from one teacher over many years or from many teachers in a short time? Use specific reasons.`
];
const SHADOW=[`I am applying for a master's program in communication studies.`,`My goal is to improve digital literacy in my community.`,`Could you explain the requirements for the scholarship?`,`In my opinion, clear communication builds trust.`,`I would like to thank you for your time and consideration.`,`My undergraduate background in Arabic literature taught me to read texts closely.`,`I would like to study how media shapes public attitudes.`,`After graduation, I plan to return and train young speakers in my region.`];

// Format tes. Sumber: ets.org/toefl/itp/test-content dan /scoring (dilihat 6 Des 2026).
const ITP={
rows:[['Listening Comprehension','50 soal','35 menit','31–68'],['Structure and Written Expression','40 soal','25 menit','31–68'],['Reading Comprehension','50 soal','55 menit','31–67'],['Total','140 soal','115 menit','310–677']],
cefr:[['C1',620,62,64,60],['B2',543,55,53,55],['B1',433,46,43,41],['A2',343,38,32,33]]
};

const PLAN=[
{t:'Minggu 1: ukur titik awal',f:['Kerjakan kuis Grammar dan 2 passage Reading di app ini; catat skor','Tulis 5 kesalahan terbanyak di Buku kesalahan','Dengarkan 3 percakapan pendek lalu cek transkrip','Baca Pustaka: format tes dan sampel soal resmi ETS']},
{t:'Minggu 2: pola Structure dasar',f:['Pelajari pola 1–5 di Pola Structure','Kerjakan 15 soal Written Expression','15 kata baru dari Kosakata','Shadowing 3 kalimat per hari']},
{t:'Minggu 3: Listening Bagian A',f:['Kuasai idiom dan inferensi percakapan pendek','Kerjakan semua 8 percakapan tanpa melihat transkrip dulu','Tonton 1 video kuliah pendek (TED atau VOA) tanpa teks','Tulis 10 ungkapan baru yang kamu dengar']},
{t:'Minggu 4: pola Structure lanjutan',f:['Pelajari pola 6–10 (parallel, relative clause, conditional, inversi)','Ulangi semua soal Grammar yang salah','20 kata baru; ulang kartu yang jatuh tempo','Tulis 1 esai 150 kata dan periksa dengan daftar cek']},
{t:'Minggu 5: Reading teknik dasar',f:['Latih skimming: baca kalimat pertama tiap paragraf','Kerjakan 2 passage Reading dengan batas 13 menit per passage','Catat 10 kata dari konteks','Baca 1 artikel VOA Learning English level lanjut']},
{t:'Minggu 6: Listening Bagian B dan C',f:['Dengarkan pengumuman dan kuliah singkat; catat 3 poin utama','Jawab soal dulu, baru buka transkrip','Shadowing 5 kalimat panjang','Evaluasi tengah program: ulangi kuis Grammar']},
{t:'Minggu 7: Reading kecepatan',f:['4 passage Reading berurutan','Latih soal inferensi dan tujuan penulis','20 kata baru','Perbarui Buku kesalahan dan cari pola']},
{t:'Minggu 8: Structure cepat',f:['40 soal (15 melengkapi + 25 mencari kesalahan) dalam 25 menit','Pola 11–14 di Pola Structure','Latih mengenali kesalahan: subjek–kata kerja, preposisi, bentuk kata','Hitung estimasi skor di tab Skor']},
{t:'Minggu 9: simulasi bagian',f:['Satu simulasi Listening penuh dari sumber resmi atau lembaga uji','Satu simulasi Reading penuh dengan penghitung waktu','Tulis alasan tiap kesalahan','Jangan menambah materi baru malam sebelum simulasi']},
{t:'Minggu 10: simulasi penuh',f:['Simulasi tes lengkap 115 menit dalam satu duduk','Masukkan skor ke tab Skor','Fokus bagian terlemah 5 hari ke depan','Ulang kartu kosakata yang masih sering salah']},
{t:'Minggu 11: penajaman',f:['Simulasi kedua; bandingkan dengan minggu 10','Kerjakan ulang soal dari Buku kesalahan','Latihan eliminasi: coret 2 pilihan, pilih yang terbaik','Daftar tes resmi bila belum']},
{t:'Minggu 12: tes resmi',f:['Ringkas pola Structure dan strategi di satu halaman','Tidur teratur; siapkan KTP dan perlengkapan','Ikut tes resmi','Simpan sertifikat dan catat masa berlaku (2 tahun)']}
];

const POLA=[
['Subjek dan kata kerja harus cocok','Kata kerja mengikuti inti subjek, bukan kata di dekatnya. "The number of" tunggal; "a number of" jamak. Frasa as well as, along with tidak mengubah subjek.','The number of applicants has increased.','The number of applicants have increased.'],
['Waktu dan bentuk kata kerja','Since + titik waktu; for + durasi. Dua peristiwa lampau: yang lebih dulu memakai past perfect. Tenggat masa depan: future perfect.','She has worked here since 2022 / for three years.','She has worked here since three years.'],
['Passive voice','be + V3. Dipakai bila pelaku tak penting. Cek bentuk be sesuai waktu dan subjek.','The results will be published next month.','The results will publish next month.'],
['Gerund dan infinitive','Gerund setelah suggest, avoid, enjoy, look forward to, be used to, dan preposisi. Infinitive setelah want, decide, require, remind + objek.','He suggested practicing twice. I look forward to meeting you.','He suggested to practice. I look forward to meet you.'],
['Parallel structure','Unsur sejenis dalam daftar atau pasangan (both…and, not only…but also, either…or) harus berbentuk sama.','The campaign aims to inform, engage, and persuade.','The campaign aims to inform, engaging, and persuasion.'],
['Relative clause','Who/whom untuk orang, which untuk benda, that untuk keduanya (restriktif), whose untuk milik. Jangan mengulang objek.','The book that I read was useful.','The book that I read it was useful.'],
['Conditional','Tipe 1: if + present, will. Tipe 2: if + past, would. Tipe 3: if + past perfect, would have + V3. Jangan pakai will di klausa if.','If he arrives on time, we will start.','If he will arrive on time, we will start.'],
['Inversi','Setelah kata negatif di awal (rarely, hardly, not only, never), kata bantu mendahului subjek.','Rarely have I heard such a clear talk.','Rarely I have heard such a clear talk.'],
['Perbandingan','-er than untuk kata sifat pendek; more … than untuk panjang. The + comparative, the + comparative. Superlatif dengan the.','Her proposal is clearer than mine.','Her proposal is more clear than mine.'],
['Terhitung dan tak terhitung','Information, advice, equipment, research, evidence tak terhitung: tanpa -s, kata kerja tunggal, much dan a little.','The information is useful.','The informations are useful.'],
['Kata sambung','Although/though/because + klausa; despite/because of + frasa benda. Jangan pakai although dan but bersama.','Although she was tired, she finished.','Although she was tired, but she finished.'],
['Preposisi tetap','interested in, depend on, different from, responsible for, apologize for, good at, look forward to.','He is interested in media policy.','He is interested on media policy.'],
['Bentuk kata','-ing menyebabkan perasaan (boring); -ed merasakan (bored). Adverb (-ly) untuk menerangkan kata kerja.','The talk was boring. She speaks well.','The talk was bored. She speaks good.'],
['Klausa tidak langsung','Urutan kalimat biasa (subjek sebelum kata kerja), tanpa do/does. Ya/tidak: if atau whether. Reported speech menggeser waktu mundur.','I don\'t know where the library is.','I don\'t know where is the library.']
];

const TIPS=[
['Listening Bagian A: percakapan pendek',['Dengarkan ucapan kedua; jawabannya hampir selalu berkaitan dengan kalimat terakhir.','Waspadai idiom (tell me about it, I couldn\'t agree more) dan kalimat negatif.','Pilihan yang memakai kata persis sama dengan audio sering jebakan.']],
['Listening Bagian B dan C: percakapan panjang dan ceramah',['Baca pilihan jawaban selagi menunggu audio untuk menebak topik.','Catat angka, tempat, dan alasan. Soal biasa: why, what will the speaker do next.','Jangan terpaku pada satu kata yang terlewat; lanjut dan tangkap inti.']],
['Structure: tahan keinginan membaca ulang',['Soal melengkapi kalimat: cari subjek atau kata kerja yang hilang.','Soal mencari kesalahan: cek subjek–kata kerja, waktu, bentuk kata, preposisi.','Target waktu: sekitar 35 detik per soal.']],
['Reading: urutan membaca',['Baca soal dulu, lalu skim paragraf; baca teliti hanya bagian yang dijawab.','Untuk vocabulary-in-context, masukkan tiap pilihan ke kalimat.','Atur waktu: sekitar 11 menit per passage.']],
['Hari tes',['Datang 30 menit lebih awal dengan KTP asli dan perlengkapan yang diminta penyelenggara.','Jawab semua soal. Jawaban kosong tidak membantu.','Bila ragu, coret dua pilihan terlemah, lalu pilih yang tersisa.']]
];

// Pustaka. Tautan ETS, VOA, British Council, EAP Foundation, Purdue OWL sudah dibuka dan dicek pada 6 Des 2026; lainnya dikenal luas tetapi belum dibuka ulang.
const RES=[
{g:'Resmi ETS dan info tes',items:[
['TOEFL ITP: sampel soal dan buku panduan peserta','https://www.ets.org/toefl/itp/prepare.html','Sampel soal interaktif Level 1 dan Test Taker Handbook. Mulai dari sini.'],
['TOEFL ITP: isi tes','https://www.ets.org/toefl/itp/test-content.html','Jumlah soal, waktu, dan skala skor per bagian.'],
['TOEFL ITP: skor dan CEFR','https://www.ets.org/toefl/itp/scoring.html','Cara skor dihitung, pemetaan CEFR, dan masa berlaku 2 tahun.'],
['TOEFL ITP: tentang tes','https://www.ets.org/toefl/itp/about.html','Ringkasan program ITP Level 1 dan 2.']]},
{g:'Listening',items:[
['VOA Learning English','https://learningenglish.voanews.com/','Berita sederhana dengan audio dan teks, pemula sampai lanjut.'],
['BBC Learning English: 6 Minute English','https://www.bbc.co.uk/learningenglish','Diskusi enam menit dengan transkrip dan kosakata.'],
['British Council LearnEnglish','https://learnenglish.britishcouncil.org/','Latihan listening bertingkat dengan soal dan transkrip, plus tes level gratis.'],
['TED Talks','https://www.ted.com/','Kuliah umum dengan teks bahasa Inggris. Pilih topik komunikasi dan media.']]},
{g:'Reading dan Writing',items:[
['Purdue OWL: General Writing','https://owl.purdue.edu/owl/general_writing/index.html','Panduan menulis akademik, tata bahasa, dan tanda baca.'],
['VOA Learning English: artikel level lanjut','https://learningenglish.voanews.com/','Baca artikel sambil mendengarkan audionya.'],
['British Council LearnEnglish: reading dan writing','https://learnenglish.britishcouncil.org/','Teks bertingkat dan latihan menulis.']]},
{g:'Grammar',items:[
['Perfect English Grammar','https://www.perfect-english-grammar.com/','Penjelasan singkat plus latihan interaktif tiap pola.'],
['Khan Academy: Grammar','https://www.khanacademy.org/humanities/grammar','Kursus tata bahasa gratis dengan latihan.'],
['EnglishPage','https://www.englishpage.com/','Pelajaran tenses dan kuis, lengkap dengan contoh.'],
['LanguageTool','https://languagetool.org/','Pemeriksa tata bahasa untuk menyunting tulisanmu.']]},
{g:'Kosakata',items:[
['Academic Word List (Coxhead)','https://www.eapfoundation.com/vocab/academic/awllists/','570 keluarga kata akademik dalam 10 sublist berdasarkan frekuensi.'],
['Cambridge Dictionary','https://dictionary.cambridge.org/','Kamus Inggris–Inggris dengan contoh kalimat dan audio.'],
['Longman Dictionary (LDOCE)','https://www.ldoceonline.com/','Kamus pembelajar dengan kolokasi.'],
['Anki','https://apps.ankiweb.net/','Aplikasi kartu ingatan berjarak (spaced repetition).'],
['YouGlish','https://youglish.com/','Dengarkan pengucapan kata dalam video nyata.']]},
{g:'Buku acuan (cari di perpustakaan kampus)',items:[
['Longman Preparation Course for the TOEFL Test','','Latihan lengkap untuk tiga bagian.'],
['Cambridge Preparation for the TOEFL Test','','Soal dan strategi dari penerbit Cambridge.'],
['Understanding and Using English Grammar (Azar)','','Rujukan tata bahasa lengkap dengan latihan.'],
['English Grammar in Use (Murphy)','','Tata bahasa tingkat menengah, satu topik per halaman.'],
['Academic Vocabulary in Use (McCarthy dan O\'Dell)','','Kosakata akademik bertema dengan latihan.']]},
{g:'Tes resmi di Indonesia',items:[
['Pusat bahasa kampus tujuan','','Banyak pusat bahasa universitas menyelenggarakan TOEFL ITP. Tanyakan jadwal dan biaya.'],
['Booklet beasiswa','','Cek jenis tes, skor minimal, masa berlaku, dan lembaga yang diterima sebelum mendaftar tes.']]}
];
const STUDYDAY=[['15 menit','Kartu kosakata'],['15 menit','Kuis grammar atau Written Expression'],['15 menit','Reading atau Listening'],['10 menit','Writing atau shadowing'],['5 menit','Catat kesalahan hari ini']];

const SCH=[
{id:'lpdp',n:'LPDP Beasiswa Reguler S2',by:'LPDP, Kementerian Keuangan',link:'https://lpdp.kemenkeu.go.id',win:'2026: Tahap 1 buka 22 Jan sampai 23 Feb. Tahap 2 buka 30 Jun sampai 31 Jul, hasil diumumkan 30 Nov.',est:'2027-07-31',estNote:'Perkiraan penutupan Tahap 2 2027 dari pola 2026. Tahap 1 biasanya Jan–Feb.',syarat:['WNI, lulusan S1 atau D4.','IPK minimal 3,00 (skala 4).','Usia maksimal 35 tahun per 31 Desember tahun pendaftaran.','Acuan skor magister dalam negeri: TOEFL ITP 500, iBT 61, atau IELTS 6,0. Syarat bisa berubah per periode, cek booklet.','Punya LoA unconditional: pilih 1 kampus. Belum punya: pilih 3 kampus atau prodi serumpun dari daftar PT LPDP.','Berkas: esai, surat rekomendasi, surat pernyataan. Seleksi substansi berupa tulisan, wawancara, dan LGD.']},
{id:'share',n:'LPDP Beasiswa SHARE',by:'LPDP, Kementerian Keuangan',link:'https://lpdp.kemenkeu.go.id',win:'2026: ikut jadwal Tahap 2 LPDP. Cek booklet SHARE.',est:'',estNote:'Isi tanggal saat jadwal resmi keluar.',syarat:['Skema untuk bidang sosial dan humaniora. Pastikan Ilmu Komunikasi ada di daftar prodi pada booklet.','Acuan skor Tahap 2 2026 magister dalam negeri: TOEFL iBT 61 atau ITP 500.','Ada ketentuan khusus pemilihan kampus dalam negeri. Baca booklet SHARE periode berjalan.']},
{id:'bib',n:'Beasiswa Indonesia Bangkit (BIB) Kemenag–LPDP',by:'Kementerian Agama dan LPDP',link:'https://beasiswa.kemenag.go.id',win:'2026: pendaftaran 1 Apr sampai 31 Mei (diperpanjang ke 5 Jun), skolastik 25–29 Jun, wawancara Juli, pengumuman 28 Jul.',est:'2027-05-31',estNote:'Perkiraan dari pola 2026.',syarat:['Jalur keagamaan (misalnya Unggulan Keagamaan, Magister Lanjut Doktor Studi Islam). Cek apakah prodi Ilmu Komunikasi atau Komunikasi Penyiaran Islam termasuk pada panduan tahun berjalan.','Tes bahasa Inggris yang disebut di pedoman antara lain TOEFL, IELTS, Duolingo. Cek panduan program.','Latar S1 Studi Islam dan Sastra Arab cocok dengan jalur ini. BIB juga punya jalur khusus Bahasa dan Sastra Arab.']},
{id:'cofund',n:'LPDP Co-Funding S2',by:'LPDP bersama mitra',link:'https://lpdp.kemenkeu.go.id',win:'2026: pendaftaran 29 Mei sampai 30 Jun.',est:'2027-06-30',estNote:'Perkiraan dari pola 2026.',syarat:['Skema bersama mitra atau kampus; program dan syarat berbeda tiap mitra.','Baca panduan tiap program di situs LPDP.']},
{id:'komdigi',n:'Beasiswa S2 Komdigi (dulu Kominfo)',by:'Kementerian Komunikasi dan Digital',link:'https://komdigi.go.id',win:'Tidak rutin tiap tahun. Edisi 2024 membuka Magister Ilmu Komunikasi di kampus mitra seperti UI dan UGM.',est:'',estNote:'Pantau pengumuman resmi.',syarat:['Edisi lama menyasar PNS, TNI, Polri, dan non-PNS dengan latar kerja bidang TIK.','Edisi lama untuk umum: usia maksimal 33 tahun. Cek edisi terbaru.']},
{id:'bpi',n:'Beasiswa Pendidikan Indonesia (Kemdikbudristek)',by:'Kemdikbudristek',link:'https://beasiswa.kemdikbud.go.id/',win:'Jadwal berbeda tiap tahun. Pantau portal resmi.',est:'',estNote:'Pantau portal.',syarat:['Kriteria dan kuota berubah tiap periode; sebagian jalur khusus guru dan tenaga kependidikan.','Cek apakah ada jalur umum S2 pada periode berjalan.']},
{id:'kampus',n:'Beasiswa dari kampus tujuan',by:'Sekolah Pascasarjana tiap kampus',link:'',win:'Jadwal mengikuti penerimaan mahasiswa baru tiap kampus.',est:'',estNote:'Isi dari laman pascasarjana kampus.',syarat:['Tanyakan potongan UKT atau beasiswa prestasi di bagian akademik.','Siapkan sebagai rencana cadangan bila beasiswa utama belum lolos.']}
];

const PHASES=[['Fase 1','Des 2026–Jan 2027','Fondasi'],['Fase 2','Feb–Mar 2027','Tes dan kampus'],['Fase 3','Apr–Mei 2027','Dokumen'],['Fase 4','Jun–Jul 2027','Pendaftaran'],['Fase 5','Agu–Nov 2027','Seleksi']];
const RM=[
['a1',0,'Tetapkan 3 kampus dan konsentrasi Ilmu Komunikasi yang dituju'],
['a2',0,'Baca booklet LPDP terbaru dan catat daftar PT tujuan serta prodi'],
['a3',0,'Kerjakan kuis grammar dan reading di app ini sebagai tes diagnostik'],
['a4',0,'Mulai belajar bahasa Inggris 60 menit per hari'],
['a5',0,'Kumpulkan bukti kontribusi: foto, sertifikat, tautan, angka peserta dan dampak'],
['b1',1,'Ikut simulasi TOEFL ITP resmi atau tes uji dari lembaga resmi'],
['b2',1,'Daftar tes TOEFL ITP resmi, target 500 atau lebih'],
['b3',1,'Riset dosen dan topik penelitian di tiap kampus target'],
['b4',1,'Hubungi prodi tentang jadwal seleksi dan syarat LoA'],
['b5',1,'Tulis draf pertama esai kontribusi'],
['c1',2,'Minta 2–3 surat rekomendasi, beri waktu 3–4 minggu'],
['c2',2,'Selesaikan draf rencana studi dan topik riset'],
['c3',2,'Legalisir ijazah dan transkrip, pindai semua berkas'],
['c4',2,'Daftar seleksi kampus untuk LoA sesuai jadwal masing-masing'],
['c5',2,'Minta 2 orang membaca dan mengomentari esai'],
['d1',3,'Buat akun dan isi formulir beasiswa, unggah semua berkas'],
['d2',3,'Kirim pendaftaran paling lambat 3 hari sebelum penutupan'],
['e1',4,'Latihan wawancara 2 kali per minggu'],
['e2',4,'Latihan LGD bersama teman'],
['e3',4,'Pantau pengumuman dan siapkan rencana cadangan']
];

// Bank wawancara: [kategori, pertanyaan, petunjuk, jenis kerangka: s=STAR, p=PREP, t=lalu-kini-depan]
const IQ=[
['Pribadi dan motivasi','Ceritakan tentang dirimu dalam 2 menit.','Masa lalu, sekarang, tujuan. Tutup dengan alasan S2.','t'],
['Pribadi dan motivasi','Mengapa memilih Ilmu Komunikasi untuk S2 padahal S1 kamu bidang lain?','Tunjukkan benang merah, misalnya menyampaikan pesan dan literasi.','p'],
['Pribadi dan motivasi','Mengapa kamu butuh beasiswa dan mengapa harus kamu?','Jawab dengan dampak dan kesiapan, bukan hanya biaya.','p'],
['Pribadi dan motivasi','Apa kelebihan dan kelemahanmu?','Kelemahan nyata disertai langkah perbaikan.','s'],
['Pribadi dan motivasi','Ceritakan kegagalan terbesarmu.','Pakai STAR, beri porsi terbesar pada pelajaran.','s'],
['Pribadi dan motivasi','Apa rencanamu bila tidak lolos?','Rencana cadangan menunjukkan kedewasaan.','p'],
['Akademik dan rencana studi','Topik penelitian apa yang ingin kamu angkat dan mengapa penting?','Masalah, data singkat, pertanyaan riset, manfaat.','p'],
['Akademik dan rencana studi','Mengapa memilih kampus dan prodi ini?','Sebut dosen, kurikulum, dan kekuatan riset spesifik.','p'],
['Akademik dan rencana studi','Bahasa Inggrismu bagaimana, dan apa rencanamu meningkatkannya?','Jujur, sebut skor terakhir, jadwal belajar, target.','p'],
['Akademik dan rencana studi','Teori komunikasi apa yang paling kamu kuasai? Beri contoh.','Pilih satu teori, jelaskan dan terapkan pada kasus nyata.','p'],
['Akademik dan rencana studi','Bagaimana kamu menyelesaikan studi tepat waktu?','Beri garis waktu per semester.','p'],
['Kontribusi dan kepemimpinan','Apa kontribusi nyata yang sudah kamu lakukan?','Pakai angka: jumlah peserta, lama program, hasil.','s'],
['Kontribusi dan kepemimpinan','Ceritakan pengalaman memimpin tim yang sulit.','STAR. Tekankan cara kamu mendengar dan memutuskan.','s'],
['Kontribusi dan kepemimpinan','Apa rencanamu 5 dan 10 tahun setelah lulus?','Konkret: peran, sektor, lokasi, ukuran keberhasilan.','t'],
['Kontribusi dan kepemimpinan','Bagaimana studimu bermanfaat bagi daerah dan Indonesia?','Hubungkan ke satu masalah yang kamu kenal langsung.','p'],
['Kontribusi dan kepemimpinan','Apa arti kembali dan mengabdi bagi kamu?','Beri alasan pribadi dan rencana langkah pertama.','p'],
['Kontribusi dan kepemimpinan','Bagaimana kamu mengukur keberhasilan programmu?','Indikator: jumlah, perubahan perilaku, keberlanjutan.','p'],
['Situasional','Rekan tim tidak berkontribusi saat tenggat dekat. Apa tindakanmu?','Bicara langsung, tawarkan bantuan, atur ulang peran.','s'],
['Situasional','Kamu diminta membuat konten yang bertentangan dengan nilaimu. Apa responsmu?','Tegas pada prinsip, tawarkan alternatif.','s'],
['Situasional','Temanmu menyebar hoaks di grup kampus. Apa yang kamu lakukan?','Koreksi dengan sumber, sopan, lalu ajak cek fakta bersama.','s'],
['Situasional','Dana programmu dipotong 50%. Bagaimana menyesuaikan?','Prioritaskan tujuan inti, cari mitra, komunikasikan perubahan.','s'],
['Isu terkini','Bagaimana dampak AI terhadap profesi komunikasi?','Peluang dan risiko, lalu sikap pribadimu.','p'],
['Isu terkini','Bagaimana cara mengatasi disinformasi di media sosial?','Tiga lapis: literasi, platform, regulasi.','p'],
['Isu terkini','Seperti apa komunikasi publik pemerintah yang efektif di era digital?','Contoh baik dan buruk, lalu usulanmu.','p'],
['Isu terkini','Bagaimana meningkatkan literasi digital di daerah dengan akses terbatas?','Gunakan saluran lokal, tokoh setempat, materi sederhana.','p'],
['Isu terkini','Bagaimana pandanganmu tentang kebebasan berekspresi dan etika bermedia?','Seimbang, beri batas dan alasan.','p'],
['Isu terkini','Masalah komunikasi apa yang paling perlu diselesaikan di Indonesia?','Pilih satu, beri bukti dan jalur solusi.','p'],
['Isu terkini','Bagaimana kamu mengikuti isu terkini setiap hari?','Sebut sumber tertentu dan kebiasaanmu menyaringnya.','p']
];
const SKEL={
s:`Situasi: \nTugas: \nAksi: \nHasil (angka) dan pelajaran: `,
p:`Poin (jawaban langsung): \nAlasan: \nContoh nyata: \nPoin (penegasan): `,
t:`Latar belakang: \nYang sedang saya kerjakan: \nMengapa S2 dan rencana setelahnya: `
};
const KERANGKA={s:'STAR',p:'PREP',t:'Lalu, kini, depan'};
const STATUSQ=['Belum','Draf','Siap','Lancar'];

const LGD=[
`Pembatasan media sosial untuk anak di bawah 16 tahun`,`Penanganan hoaks menjelang pemilu`,`Penggunaan AI di ruang redaksi`,`Literasi digital di daerah 3T`,`Transparansi iklan oleh influencer`,`Kebebasan berpendapat dan UU ITE`,`Digitalisasi komunikasi pemerintah`,`Disinformasi kesehatan di media sosial`
];
const ESAI={
kontribusi:{n:'Esai kontribusi',s:[
['Masalah yang kamu lihat','Masalah komunikasi apa yang kamu temui langsung? Sebut tempat, kelompok, dan satu data.'],
['Yang sudah kamu lakukan','Aksi nyata (misalnya pelatihan, komunitas literasi) dengan angka: peserta, durasi, hasil.'],
['Yang ingin kamu pelajari di S2','Ilmu atau keterampilan yang belum kamu punya dan mengapa kampus ini cocok.'],
['Rencana kontribusi','Apa yang kamu kerjakan 1 tahun, 5 tahun, dan 10 tahun setelah lulus.'],
['Penutup','Komitmen kembali dan mengabdi, satu kalimat kuat.']]},
motivasi:{n:'Esai motivasi',s:[
['Pembuka','Satu momen kunci yang membuatmu ingin melanjutkan studi.'],
['Perjalanan akademik dan organisasi','Tiga pencapaian yang paling relevan, dengan hasil terukur.'],
['Tantangan dan pelajaran','Satu kegagalan atau hambatan dan apa yang berubah setelahnya.'],
['Mengapa Ilmu Komunikasi dan kampus ini','Hubungkan latar belakangmu dengan prodi dan dosen tertentu.'],
['Penutup','Siapa yang akan merasakan manfaat studimu.']]}
};
const RENCANA=[['Judul atau topik riset',2],['Latar belakang masalah',5],['Pertanyaan riset',3],['Tinjauan teori singkat',4],['Metode (kualitatif, kuantitatif, campuran) dan alasannya',4],['Kontribusi akademik dan praktis',3],['Rencana 4 semester (mata kuliah, proposal, penelitian, tesis)',5],['Rencana setelah lulus',3]];
const REC_TPL=`Yth. [Nama Bapak/Ibu],

Assalamualaikum Wr. Wb. Saya [nama kamu], [status/kelas/angkatan]. Saya berencana melanjutkan S2 [prodi] melalui beasiswa [nama beasiswa] dan membutuhkan surat rekomendasi dari Bapak/Ibu karena Bapak/Ibu mengenal perjalanan akademik dan kegiatan saya.

Tenggat pengunggahan surat: [tanggal]. Saya lampirkan CV, draf esai, dan ringkasan poin yang bisa Bapak/Ibu tonjolkan agar penulisan lebih mudah.

Terima kasih atas waktu dan bantuannya.

Hormat saya,
[nama kamu]`;
const BERKAS=['KTP','Ijazah S1 (legalisir)','Transkrip nilai (legalisir)','Sertifikat TOEFL atau IELTS yang masih berlaku','LoA kampus (bila ada)','Surat rekomendasi 1','Surat rekomendasi 2','Esai kontribusi','Esai motivasi atau rencana studi','CV','Pas foto','Sertifikat organisasi, pelatihan, atau prestasi','Surat pernyataan dari aplikasi pendaftaran','Dokumen tambahan sesuai booklet tahun berjalan'];
const KAMPUS=['Universitas Indonesia','Universitas Gadjah Mada','Universitas Airlangga','Universitas Padjadjaran','UIN Syarif Hidayatullah Jakarta'];
