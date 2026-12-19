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
  }
];
