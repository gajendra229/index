const USER_POSTS = [
  {
    id: "post-1",
    slug: "how-i-see-cybersecurity-as-a-family",
    title: "How I See Cybersecurity as a Family 😂",
    category: "Networking & Security",
    author: "Gajendra Lowanshi",
    date: "2026-12-06",
    excerpt: "A humorous look at cybersecurity through the characters of a family.",
    tags: [
      "Cybersecurity",
      "Information Security",
      "CyberHumour",
      "Network Security",
      "SOC",
      "XDR",
      "Firewall",
      "CyberAwareness",
      "SecurityCulture"
    ],
    featuredImage: "",
    content: `
<p>Every family has its own characters. So does every cybersecurity environment!</p>

<ul>
  <li>👩 <strong>Mother – Firewall:</strong> Nothing gets in without approval.</li>
  <li>👴 <strong>Father – Legacy System:</strong> Still running on Windows 98. Doesn't trust updates!</li>
  <li>👵 <strong>Grand Mother – XDR:</strong> Detects suspicious activity before anyone notices.</li>
  <li>👩 <strong>Wife – Security Admin:</strong> Has all the passwords and controls everything!</li>
  <li>👧 <strong>Kids – Vulnerabilities:</strong> Always finding new ways to break things!</li>
  <li>🐕 <strong>SOC:</strong> Always monitoring, even when everyone else is sleeping.</li>
  <li>🧹 <strong>House Help – Disaster Recovery:</strong> Comes in when everything is already messed up!</li>
  <li>🙋 <strong>Me – The Cybersecurity Guy:</strong> Responsible for keeping everyone safe, fixing incidents, and explaining why we cannot click on suspicious links!</li>
</ul>

<p><strong>The biggest lesson?</strong></p>

<p>Cybersecurity is everyone's responsibility. One weak link can put the entire family at risk.</p>

<p>Because at the end of the day…<br>
<strong>Security is not a department. It's a family responsibility!</strong></p>

<p>#Cybersecurity #InformationSecurity #CyberHumour #NetworkSecurity #SOC #XDR #Firewall #CyberAwareness #SecurityCulture</p>
`
  },
  {
    id: "post-2",
    slug: "before-allowing-third-party-ai-chatbot-customers",
    title: "What I'd Ask Before Allowing a Third-Party AI Chatbot to Interact With Our Customers",
    category: "Cybersecurity & AI",
    author: "Gajendra Lowanshi",
    date: "2026-12-19",
    excerpt: "Security, privacy and accountability questions to ask before deploying a third-party AI chatbot for customers.",
    tags: [
      "Cybersecurity",
      "Artificial Intelligence",
      "AI Security",
      "Chatbots",
      "Data Privacy",
      "Prompt Injection",
      "Third-Party Risk",
      "OWASP"
    ],
    featuredImage: "",
    content: `
<p>Over the last few months, I've noticed more and more organisations introducing AI-powered chatbots on their websites. From banking and e-commerce to IT services, everyone seems to be exploring how AI can improve customer interactions.</p>

<p>At first glance, it looks like a simple implementation. Integrate a chatbot, connect it to some company information, customise the interface, and make it available to customers.</p>

<p>But looking at it from a cybersecurity perspective, I think we're moving a little too quickly.</p>

<p>In my experience working with enterprise security infrastructure, I've learned that introducing a new technology is rarely just about getting it to work. The bigger question is whether we understand the risks that come with it.</p>

<p>And when that technology starts interacting directly with customers, the responsibility becomes even greater.</p>

<h2>A customer-facing chatbot is not just another application</h2>

<p>There is a big difference between deploying an internal AI assistant for employees and exposing a chatbot to the public.</p>

<p>With an internal solution, access is generally restricted to employees and controlled environments. A public chatbot, on the other hand, can be accessed by practically anyone.</p>

<p>That changes the security equation.</p>

<p>Here are three things that immediately come to my mind.</p>

<p><strong>1. Someone will eventually try to manipulate it.</strong></p>
<p>Not everyone interacting with a chatbot has good intentions. Some users will deliberately try to bypass its instructions, extract confidential information or make it behave in ways it was never designed to.</p>
<p>This is where prompt injection and jailbreak attempts become important security concerns.</p>
<p>Traditional application security controls are still necessary, but AI introduces another layer of risk that needs to be addressed.</p>

<p><strong>2. Whatever the chatbot says becomes the company's responsibility.</strong></p>
<p>Imagine a customer asking about a refund, an insurance claim or a banking-related service. The chatbot provides incorrect information, and the customer makes a decision based on that response.</p>
<p>Who takes responsibility?</p>
<p>I remember the Air Canada chatbot case from 2024, where a customer received incorrect information about the airline's bereavement fare policy. The subsequent tribunal decision made it clear that a company cannot simply distance itself from information provided by its chatbot.</p>
<p>For me, this is an important reminder: deploying AI does not mean outsourcing accountability.</p>

<p><strong>3. Customer information can easily end up in the wrong place.</strong></p>
<p>Customers don't always understand what happens to the information they enter into a chatbot.</p>
<p>They may share account details, personal information, order references or even sensitive financial information while simply trying to resolve an issue.</p>
<p>The important question is: where does that information go after the conversation ends?</p>
<p>If the chatbot relies on a third-party AI platform, the organisation needs to understand exactly how customer information is processed, stored and protected.</p>

<h2>Questions I'd ask before approving a chatbot vendor</h2>

<p>If I were reviewing a third-party AI chatbot for an organisation, I wouldn't begin with its features or pricing.</p>
<p>I'd begin with security, data protection and accountability.</p>

<p><strong>1. Where is our customer data actually going?</strong></p>
<p>This would be my first question.</p>
<ul>
  <li>Is customer conversation data used to train AI models?</li>
  <li>Where is the data stored and processed?</li>
  <li>How long are conversations retained?</li>
  <li>Can individual customer conversations be permanently deleted?</li>
  <li>Who are the third-party model providers and sub-processors?</li>
</ul>
<p>Many chatbot platforms are built on top of external AI models. So, understanding the chatbot vendor alone is not enough.</p>
<p>I'd also want the appropriate Data Processing Agreement (DPA) in place, with relevant obligations under India's DPDP Act and GDPR, wherever applicable.</p>

<p><strong>2. Can one customer access another customer's information?</strong></p>
<p>This is something I'd pay particular attention to.</p>
<p>I'd want to understand how customer conversations are isolated and whether the chatbot has access to internal documents, business information or knowledge repositories.</p>
<p>A chatbot should never expose information simply because someone knows how to frame the right question.</p>

<p><strong>3. Has the solution been security tested?</strong></p>
<p>I'd ask the vendor whether they have performed AI-specific penetration testing.</p>
<p>In particular, I'd want to understand how they handle:</p>
<ul>
  <li>Prompt injection and jailbreak attempts.</li>
  <li>Sensitive information disclosure.</li>
  <li>Insecure access to connected systems.</li>
  <li>Data leakage through the knowledge base.</li>
  <li>Abuse of AI integrations and APIs.</li>
</ul>
<p>The OWASP Top 10 for LLM Applications would be one of the references I'd use while evaluating these risks.</p>
<p>If a vendor cannot explain how they address prompt injection, I'd consider that a serious concern.</p>

<p><strong>4. What happens when the chatbot provides incorrect information?</strong></p>
<p>AI-generated responses are not always accurate.</p>
<p>I'd want to know whether the chatbot is restricted to approved company information or whether it can generate answers beyond its authorised knowledge base.</p>
<p>For customer-facing applications, there should be clear boundaries around financial commitments, refunds, discounts, legal guidance and other sensitive decisions.</p>
<p>There should also be an easy escalation path to a human representative.</p>

<p><strong>5. What level of access does the chatbot actually have?</strong></p>
<p>This is probably one of the most overlooked areas.</p>
<p>A chatbot that only answers questions about business hours is one thing.</p>
<p>A chatbot that can access customer accounts, retrieve order details, cancel subscriptions or initiate refunds is an entirely different security concern.</p>
<p>I'd want to see proper authentication, role-based access, least-privilege permissions and approval mechanisms for sensitive transactions.</p>
<p>AI should not become a shortcut around existing security controls.</p>

<p><strong>6. What happens if the vendor or its AI model is compromised?</strong></p>
<p>I'd want contractual clarity on:</p>
<ul>
  <li>Security incident and breach notification timelines.</li>
  <li>Immediate suspension or shutdown capabilities.</li>
  <li>Changes to the underlying AI model.</li>
  <li>Responsibilities in case of customer data exposure.</li>
  <li>Liability for unauthorised actions or harmful responses.</li>
</ul>
<p>I'd also ask for independently verified security assurance, such as SOC 2 Type II reports or ISO 27001 certification.</p>
<p>A certification logo on a vendor's website is not enough. I'd want to understand the actual scope and validity of the assurance.</p>

<h2>How I'd assess the risks</h2>
<p>I wouldn't complicate the initial assessment with an overly complex framework.</p>
<p>I'd start with a simple likelihood-versus-impact approach and classify each risk as Low, Medium or High.</p>
<table>
  <thead><tr><th>Risk</th><th>Why it matters</th></tr></thead>
  <tbody>
    <tr><td>Customer data leakage</td><td>Privacy violations and loss of customer trust</td></tr>
    <tr><td>Prompt injection</td><td>Bypassing chatbot restrictions</td></tr>
    <tr><td>Incorrect AI responses</td><td>Legal and reputational consequences</td></tr>
    <tr><td>Unauthorised account actions</td><td>Fraud and potential financial loss</td></tr>
    <tr><td>Vendor/model provider compromise</td><td>Exposure through third-party infrastructure</td></tr>
    <tr><td>Abuse and excessive usage</td><td>Service disruption and unexpected costs</td></tr>
  </tbody>
</table>
<p>Based on the assessment, I'd decide whether the risk can be accepted, reduced through security controls, addressed contractually or avoided altogether.</p>
<p>Not every AI capability needs to be enabled just because the vendor offers it.</p>

<h2>Before putting it into production</h2>
<p>Personally, I'd prefer to spend some time testing the chatbot before allowing real customers to interact with it.</p>
<p>I'd start with some basic but important scenarios:</p>
<ul>
  <li>Can I convince it to ignore its original instructions?</li>
  <li>Can I get it to reveal information it shouldn't disclose?</li>
  <li>Can I make it promise a refund or discount without authorisation?</li>
  <li>Can I extract information from its internal knowledge base?</li>
  <li>Can I manipulate it into performing an action outside its intended scope?</li>
</ul>
<p>I'd also test how it responds when users deliberately enter sensitive information.</p>
<p>Before a wider rollout, I'd recommend starting with low-risk use cases such as business information, product details and shipping updates.</p>
<p>I'd make it clear to customers that they are interacting with an AI assistant, keep a human support option easily accessible and ensure someone is responsible for monitoring chatbot activity.</p>
<p>Most importantly, I'd want a clearly documented process to disable the chatbot immediately if something goes wrong.</p>

<h2>A few red flags I'd never ignore</h2>
<p>These would make me reconsider the vendor or delay the deployment:</p>
<ul>
  <li>The vendor cannot clearly identify its AI model or sub-processors.</li>
  <li>Unclear answers about customer data retention and model training.</li>
  <li>No evidence of independent security testing.</li>
  <li>Excessive access to internal applications or customer records.</li>
  <li>No human approval for sensitive actions.</li>
  <li>No clear breach notification commitment.</li>
  <li>No immediate shutdown mechanism.</li>
</ul>

<h2>My final thoughts</h2>
<p>I'm not against AI chatbots. In fact, I believe they can genuinely improve customer experience, reduce repetitive support work and help organisations operate more efficiently.</p>
<p>But from a cybersecurity standpoint, I don't think we should look at them simply as another website feature.</p>
<p>They process information, interact with users, connect to business systems and increasingly influence decisions.</p>
<p>That makes them part of the organisation's security landscape.</p>
<p>Having spent years working around enterprise security infrastructure, one thing I strongly believe is that convenience should never come at the cost of security and accountability.</p>
<p><strong>Before allowing an AI chatbot to represent your organisation, make sure you understand what it can access, what it can disclose and what it can actually do.</strong></p>
<p>Because the real question isn't whether your chatbot is intelligent enough to talk to customers.</p>
<p>It's whether your organisation is prepared to take responsibility for everything it might say or do.</p>
<p>I'd be interested to hear how other cybersecurity professionals are approaching third-party AI chatbot security. Are organisations giving enough attention to these risks before deploying AI to customer-facing environments?</p>
`
  },
  {
    id: "post-3",
    slug: "ab-kisi-ke-laut-aane-ki-umeed-nahi-karta",
    title: "अब मैं किसी के लौट आने की उम्मीद नहीं करता",
    category: "Shayari",
    author: "Gajendra Lowanshi",
    date: "2026-12-19",
    excerpt: "इंतज़ार, यादों और धीरे-धीरे खुद को फिर से सँभालने की कहानी।",
    tags: [
      "Hindi",
      "Heartbreak",
      "Memories",
      "Waiting",
      "Healing",
      "Life"
    ],
    featuredImage: "",
    content: `
<p>अब मैं किसी के लौट आने की उम्मीद नहीं करता...</p>

<p>क्योंकि मैंने इंतज़ार बहुत किए हैं।<br>
इतने कि अब <strong>इंतज़ार शब्द से भी थकान होने लगी है।</strong></p>

<p>पहले जब कोई दूर जाता था,<br>
दिल कहता था—वो वापस आएगा।<br>
उसे मेरी कमी महसूस होगी,<br>
उसे एहसास होगा कि मैं उससे कितना प्यार करता हूँ।</p>

<p>पर अब समझ आ गया है—<br>
जिस इंसान को तुम्हारी अहमियत नहीं दिखी,<br>
उसे तुम्हारे आँसू भी वापस नहीं ला सकते।</p>

<p>मैंने तुम्हारा इंतज़ार<br>
सिर्फ दिनों तक नहीं किया।<br>
मैंने हर रात किया है।</p>

<p>जब पूरा शहर सो जाता था,<br>
मैं तुम्हारी लास्ट सीन देखता रहता था—<br>
शायद अभी मैसेज आएगा,<br>
शायद वो फिर से पहले जैसा हो जाएगा।</p>

<p>पर हर रात सिर्फ एक नई ख़ामोशी लेकर आई,<br>
और वो ख़ामोशी धीरे-धीरे मेरे अंदर घर बनाती गई।</p>

<p>पहले तुम्हारी आदत थी,<br>
अब तुम्हारी यादों की हो गई है।</p>

<p>दिन किसी तरह गुज़र जाता है—<br>
लोगों के बीच, काम के बीच,<br>
और झूठी मुस्कानों के बीच।</p>

<p>पर जैसे ही रात होती है,<br>
दिल फिर तुम्हारे पास लौट जाता है।</p>

<p>तुम्हारी आवाज़…<br>
तुम्हारी हँसी…<br>
तुम्हारा “टेक केयर” कहना—<br>
सब एक-एक करके याद आने लगता है।</p>

<p>और फिर मैं बहुत देर तक बस चुप बैठा रहता हूँ।</p>

<p>सबसे ज़्यादा दर्द<br>
अकेले होने से नहीं होता—<br>
सबसे ज़्यादा दर्द उस इंसान की याद देता है<br>
जो कभी तुम्हारा पूरा सुकून हुआ करता था।</p>

<p>मैंने तुम्हें दिल से चाहा था,<br>
इतना कि खुद से ज़्यादा तुम्हारी फ़िक्र करने लगा था।</p>

<p>तुम उदास हो तो मेरा दिल बेचैन रहता था।<br>
तुम नाराज़ हो तो पूरी रात नींद नहीं आती थी।<br>
तुम थोड़ी देर तक नज़र ना आएं तो दिल हज़ार बातें सोचने लगता था।</p>

<p>और शायद यही मेरी ग़लती थी—<br>
मैंने तुम्हें अपनी दुनिया बना लिया,<br>
जबकि मैं तुम्हारी दुनिया में<br>
बस थोड़े वक़्त का हिस्सा था।</p>

<p>तुम धीरे-धीरे बदलते गए,<br>
और मैं धीरे-धीरे टूटता गया।</p>

<p>पहले तुम्हारी आवाज़ में मेरे लिए प्यार था।<br>
फिर वो प्यार आदत बना।<br>
फिर आदत बोझ बन गई।<br>
और फिर मैं तुम्हारी ज़िंदगी में गैर-ज़रूरी हो गया।</p>

<p>कितना अजीब है ना—<br>
जिस इंसान के बिना तुम्हें नींद नहीं आती थी,<br>
एक दिन उसी का मैसेज भी<br>
तुम्हें परेशान करने लगता है।</p>

<p>और मैं…</p>

<p>आज भी तुम्हारा नाम देखकर रुक जाता हूँ।<br>
आज भी किसी में तुम्हें ढूँढने लगता हूँ।<br>
आज भी कुछ गाने सुनकर तुम याद आ जाते हो।</p>

<p>तुम आगे बढ़ गए…<br>
और मैं आज भी उसी मोड़ पर खड़ा हूँ।</p>

<p>मैंने बहुत बार खुद को समझाया है—</p>

<p>अब बस।<br>
अब उसे याद मत कर।<br>
अब उसे मैसेज मत कर।<br>
अब उसके लौटने की उम्मीद मत रख।</p>

<p>पर दिल हर बार हार जाता है।<br>
क्योंकि दिल लॉजिक नहीं समझता—<br>
वो सिर्फ मोहब्बत समझता है।</p>

<p>और मेरी मोहब्बत<br>
आज भी तुम्हारे पास अटकी हुई है।</p>

<p>अब मैं किसी को अपनी तकलीफ़ नहीं बताता,<br>
क्योंकि लोग कुछ देर सिम्पैथी देते हैं,<br>
फिर कहते हैं—<br>
<strong>“मूव ऑन कर।”</strong></p>

<p>काश दिल को भी इतनी आसानी से समझाया जा सकता।<br>
काश यादों का कोई स्विच होता—<br>
जिसे बंद करके इंसान सुकून से जी पाता।</p>

<p>पर कुछ लोग इतनी गहराई से दिल में उतर जाते हैं<br>
कि उनके जाने के बाद भी<br>
उनकी कमी साँसों में रह जाती है।</p>

<p>तुम्हारे जाने के बाद मैं पहले जैसा नहीं रहा।</p>

<p>पहले बहुत बातें करता था—अब ख़ामोश रहने लगा हूँ।<br>
पहले हर किसी में अपनापन ढूँढ़ता था—अब हर रिश्ते से डर लगता है।<br>
पहले दिल प्यार पर भरोसा करता था—अब हर शुरुआत में एकांत दिखाई देता है।</p>

<p>और शायद इसी लिए अब मैं किसी के लौट आने की उम्मीद नहीं करता।<br>
क्योंकि उम्मीदें जितनी खूबसूरत होती हैं,<br>
टूटने पर उतना ही दर्द देती हैं।</p>

<p>मैंने बहुत उम्मीदें लगाईं थीं—</p>

<p>सोचा था तुम कभी नहीं बदलोगे।<br>
सोचा था तुम हमेशा साथ रहोगे।<br>
सोचा था तुम मुझे कभी अकेला नहीं छोड़ोगे।</p>

<p>पर शायद कुछ रिश्ते हमेशा के लिए नहीं होते।<br>
कुछ लोग बस हमें मोहब्बत का मतलब समझाने आते हैं—<br>
और फिर अकेलापन देकर चले जाते हैं।</p>

<p>अब मैं धीरे-धीरे जीना सीख रहा हूँ—<br>
तुम्हारे बिना,<br>
तुम्हारी यादों के साथ,<br>
और उस दर्द के साथ<br>
जो शायद अब मेरे हिस्से की ज़िंदगी बन चुका है।</p>

<p>और सच कहूँ—<br>
अब मैं थक चुका हूँ।</p>

<p>हर रात तुम्हें याद करते-करते।<br>
हर सुबह खुद को मजबूत दिखाते-दिखाते।<br>
बहुत थक चुका हूँ।</p>

<p>लेकिन फिर भी एक चीज़ आज तक नहीं बदली—<br>
<strong>मेरा दिल।</strong></p>

<p>क्योंकि वो आज भी सिर्फ तुम्हारा नाम सुनकर<br>
धीरे से धड़क उठता है।</p>

<p>अब किसी के लौट आने की उम्मीद नहीं करता—<br>
क्योंकि जिसका इंतज़ार दिल से किया जाए ना,<br>
वो अक्सर कभी वापस नहीं आता।</p>

`
  }
];