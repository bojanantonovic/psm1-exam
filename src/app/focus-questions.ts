import { Question } from './question.model';

/**
 * Additional situation questions for the focus areas Forecasting and Release Planning, Artifacts,
 * Product Backlog Management, Product Value, Coaching, Stakeholders & Customers and Done.
 * Written for this app from the Scrum Guide 2020 and the Evidence-Based Management guide;
 * generated from apps/banks/psm_focus.py – edit there.
 */
export const FOCUS_QUESTIONS: readonly Question[] = [
  {
    "id": 121,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Management asks the Product Owner for a date by which the whole Product Backlog will be done. What is the best answer?",
    "options": [
      "A forecast as a range, based on the work the team has finished so far, updated after every Sprint.",
      "An exact date, calculated from the estimates of all items.",
      "No answer – Scrum does not allow forecasts.",
      "A date set by the Scrum Master after consulting the Developers."
    ],
    "correct": [
      0
    ],
    "explanation": "Forecasts in complex work use only what has already happened. A range shows the uncertainty, and each Sprint adds evidence that narrows it.",
    "section": "Forecasting and release planning"
  },
  {
    "id": 122,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Who decides when an Increment is released to users?",
    "options": [
      "The Product Owner.",
      "The Developers.",
      "The Scrum Master.",
      "The stakeholders at the Sprint Review."
    ],
    "correct": [
      0
    ],
    "explanation": "The Product Owner is accountable for maximising value, which includes deciding when releasing an Increment is valuable. The Sprint Review is not a release gate.",
    "section": "Forecasting and release planning"
  },
  {
    "id": 123,
    "area": "Forecasting and Release Planning",
    "type": "tf",
    "text": "Scrum requires the Developers to maintain a Sprint burn-down chart.",
    "options": [
      "True",
      "False"
    ],
    "correct": [
      1
    ],
    "explanation": "Burn-downs, burn-ups and cumulative flows are optional practices. The Developers need a Sprint Backlog with enough detail to inspect progress in the Daily Scrum; the form is theirs to choose.",
    "section": "Forecasting and release planning"
  },
  {
    "id": 124,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Two new Developers join a Scrum Team. In the next Sprints the team finishes less work than before. What is the most likely explanation?",
    "options": [
      "Team composition changed; the team needs time to settle, and its past data are less useful for forecasting for a while.",
      "The new Developers are not productive enough and should be replaced.",
      "The team has stopped using Scrum correctly.",
      "The Product Owner has ordered the backlog badly."
    ],
    "correct": [
      0
    ],
    "explanation": "A change in team composition changes how the team works together. Forecasts based on the old team's history become less reliable until new data exist.",
    "section": "Forecasting and release planning"
  },
  {
    "id": 125,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Management wants to compare the velocity of three Scrum Teams to find the best one. How should the Scrum Master respond?",
    "options": [
      "Explain that estimates are relative to each team, so velocity cannot be compared, and suggest looking at outcomes instead.",
      "Normalise the story points across the teams so that velocity becomes comparable.",
      "Provide the numbers – transparency is a Scrum pillar.",
      "Ask the Product Owner to decide which team is best."
    ],
    "correct": [
      0
    ],
    "explanation": "Velocity is an optional planning aid for one team. Comparing it creates pressure to inflate estimates and says nothing about value delivered.",
    "section": "Forecasting and release planning"
  },
  {
    "id": 126,
    "area": "Forecasting and Release Planning",
    "type": "multi",
    "text": "What helps the Developers forecast more confidently in Sprint Planning how much work they can complete? (Choose three.)",
    "options": [
      "Their past performance.",
      "Their upcoming capacity.",
      "Their Definition of Done.",
      "A target set by management.",
      "The number of items the Product Owner wants."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "explanation": "The more the Developers know about their past performance, their upcoming capacity and their Definition of Done, the more confident they are in their Sprint forecast.",
    "section": "Sprint Planning"
  },
  {
    "id": 127,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "A team proposes a «hardening Sprint» before each release to fix defects and finish testing. What does this indicate?",
    "options": [
      "The Definition of Done is too weak; the Increments are not really releasable.",
      "A good practice for complex products.",
      "The Sprints are too short.",
      "The Product Owner releases too often."
    ],
    "correct": [
      0
    ],
    "explanation": "Every Sprint must produce a Done, usable Increment. If extra work is needed before a release, undone work is hiding behind a weak Definition of Done.",
    "section": "Forecasting and release planning"
  },
  {
    "id": 128,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "At which event is progress toward the Product Goal discussed with stakeholders?",
    "options": [
      "Sprint Review.",
      "Daily Scrum.",
      "Sprint Retrospective.",
      "Sprint Planning."
    ],
    "correct": [
      0
    ],
    "explanation": "At the Sprint Review the Scrum Team presents the results to key stakeholders and progress toward the Product Goal is discussed; the Product Backlog may be adjusted.",
    "section": "Sprint Review"
  },
  {
    "id": 129,
    "area": "Forecasting and Release Planning",
    "type": "tf",
    "text": "The longer a Scrum Team works on a product and delivers Done Increments, the narrower its release forecasts can become.",
    "options": [
      "True",
      "False"
    ],
    "correct": [
      0
    ],
    "explanation": "Each Sprint adds evidence. Uncertainty is largest at the start and shrinks as Done Increments arrive – often drawn as a cone of uncertainty.",
    "section": "Forecasting and release planning"
  },
  {
    "id": 130,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "How does the Scrum Master serve the Product Owner in planning?",
    "options": [
      "By helping establish empirical product planning for a complex environment.",
      "By creating the release plan for the Product Owner.",
      "By tracking the velocity of each Developer.",
      "By deciding which items go into the next release."
    ],
    "correct": [
      0
    ],
    "explanation": "The Scrum Guide lists helping establish empirical product planning for a complex environment among the Scrum Master's services to the Product Owner.",
    "section": "Scrum Master"
  },
  {
    "id": 131,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Management sets the team a target of increasing velocity by 20 %. What is the most likely result?",
    "options": [
      "Estimates grow, while the value delivered stays the same.",
      "The team delivers 20 % more value.",
      "Forecasts become more reliable.",
      "The Definition of Done becomes stricter."
    ],
    "correct": [
      0
    ],
    "explanation": "A target on an estimate turns it into a measure people optimise. The easiest way to hit it is to estimate higher – the forecast becomes less useful and nothing improves for customers.",
    "section": "Forecasting and release planning"
  },
  {
    "id": 132,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Several Scrum Teams work on one product. The Product Owner needs one release forecast. What is the best basis?",
    "options": [
      "The combined history of Done work from the one Product Backlog.",
      "The sum of the story points of all teams.",
      "The forecast of the fastest team multiplied by the number of teams.",
      "A forecast from each team's manager."
    ],
    "correct": [
      0
    ],
    "explanation": "Story points of different teams are not comparable and should not be added. One product has one Product Backlog; forecasting from what was actually finished there is the empirical approach.",
    "section": "Forecasting and release planning"
  },
  {
    "id": 133,
    "area": "Artifacts",
    "type": "single",
    "text": "During the Sprint the Product Owner wants a small extra item done. What should happen?",
    "options": [
      "The Product Owner discusses it with the Developers; the Developers decide whether and how it fits without endangering the Sprint Goal.",
      "The Product Owner adds it to the Sprint Backlog.",
      "The Scrum Master adds it to the Sprint Backlog.",
      "It must wait for the next Sprint in any case."
    ],
    "correct": [
      0
    ],
    "explanation": "Only the Developers change the Sprint Backlog. Scope can be clarified and renegotiated with the Product Owner as more is learned, as long as quality does not decrease and the Sprint Goal is not endangered.",
    "section": "Sprint Backlog and Sprint Goal"
  },
  {
    "id": 134,
    "area": "Artifacts",
    "type": "multi",
    "text": "Which statements about the Sprint Backlog are true? (Choose two.)",
    "options": [
      "It is a plan by and for the Developers.",
      "It is updated throughout the Sprint as more is learned.",
      "It is fixed at the end of Sprint Planning.",
      "The Product Owner owns it."
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "The Sprint Backlog is a highly visible, real-time picture of the work the Developers plan to accomplish. It emerges during the Sprint.",
    "section": "Sprint Backlog and Sprint Goal"
  },
  {
    "id": 135,
    "area": "Artifacts",
    "type": "single",
    "text": "A stakeholder wants to add a new requirement directly to the Product Backlog. What is correct?",
    "options": [
      "The stakeholder tries to convince the Product Owner, who decides whether and where it goes.",
      "Every stakeholder may add items; the Product Owner orders them later.",
      "The Scrum Master adds it after a review.",
      "The Developers decide whether it is added."
    ],
    "correct": [
      0
    ],
    "explanation": "The Product Owner is accountable for the Product Backlog. Those wanting to change it can do so by trying to convince the Product Owner.",
    "section": "Who changes which artifact"
  },
  {
    "id": 136,
    "area": "Artifacts",
    "type": "tf",
    "text": "The Product Backlog must contain all requirements before the first Sprint starts.",
    "options": [
      "True",
      "False"
    ],
    "correct": [
      1
    ],
    "explanation": "The Product Backlog is emergent. It needs just enough items, refined enough, for the first Sprint; it is never complete.",
    "section": "Product Backlog and Product Goal"
  },
  {
    "id": 137,
    "area": "Artifacts",
    "type": "single",
    "text": "What is the commitment for the Product Backlog?",
    "options": [
      "The Product Goal.",
      "The Sprint Goal.",
      "The Definition of Done.",
      "The release plan."
    ],
    "correct": [
      0
    ],
    "explanation": "Each artifact has a commitment: Product Goal for the Product Backlog, Sprint Goal for the Sprint Backlog, Definition of Done for the Increment.",
    "section": "Product Backlog and Product Goal"
  },
  {
    "id": 138,
    "area": "Artifacts",
    "type": "single",
    "text": "A team has fulfilled its Product Goal. What happens next?",
    "options": [
      "The Product Owner develops and communicates the next Product Goal.",
      "The Scrum Team is dissolved.",
      "The team continues without a Product Goal.",
      "The stakeholders vote on the next Product Goal."
    ],
    "correct": [
      0
    ],
    "explanation": "The Scrum Team works on one Product Goal at a time and must fulfil or abandon it before taking on the next. Developing the Product Goal is part of Product Backlog management.",
    "section": "Product Backlog and Product Goal"
  },
  {
    "id": 139,
    "area": "Artifacts",
    "type": "single",
    "text": "Which statement about an Increment is correct?",
    "options": [
      "It is additive to all prior Increments and thoroughly verified, so that all Increments work together.",
      "It contains all work started during the Sprint.",
      "It exists only at the end of the Sprint.",
      "It may be released only after the Sprint Review."
    ],
    "correct": [
      0
    ],
    "explanation": "Each Increment is a concrete stepping stone toward the Product Goal, additive and verified. It must be usable to provide value.",
    "section": "Increment and Definition of Done"
  },
  {
    "id": 140,
    "area": "Artifacts",
    "type": "single",
    "text": "The Sprint Backlog is kept on one Developer's laptop and nobody else can see it. What is the main problem?",
    "options": [
      "Low transparency – inspection and adaptation in the Daily Scrum become unreliable.",
      "There is no problem as long as the work gets done.",
      "The Product Owner cannot change it.",
      "The Scrum Master cannot report status to management."
    ],
    "correct": [
      0
    ],
    "explanation": "Decisions are based on the perceived state of the artifacts. If an artifact is not transparent, inspection is misleading and risk increases.",
    "section": "Transparency of the artifacts"
  },
  {
    "id": 141,
    "area": "Artifacts",
    "type": "multi",
    "text": "Which parts make up the Sprint Backlog? (Choose three.)",
    "options": [
      "The Sprint Goal.",
      "The Product Backlog items selected for the Sprint.",
      "An actionable plan for delivering the Increment.",
      "The Definition of Done.",
      "The release plan."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "explanation": "The Sprint Backlog consists of the Sprint Goal (why), the selected items (what) and the plan (how).",
    "section": "Sprint Backlog and Sprint Goal"
  },
  {
    "id": 142,
    "area": "Artifacts",
    "type": "single",
    "text": "During the Sprint the Developers learn that one selected item is far bigger than expected. What should they do?",
    "options": [
      "Collaborate with the Product Owner to renegotiate the scope of the Sprint Backlog without affecting the Sprint Goal.",
      "Extend the Sprint until the item is done.",
      "Lower the Definition of Done for this item.",
      "Cancel the Sprint."
    ],
    "correct": [
      0
    ],
    "explanation": "If the work turns out to be different than expected, the Developers collaborate with the Product Owner to negotiate the scope of the Sprint Backlog within the Sprint, without affecting the Sprint Goal.",
    "section": "Sprint Backlog and Sprint Goal"
  },
  {
    "id": 143,
    "area": "Artifacts",
    "type": "tf",
    "text": "Product Backlog items must be written as user stories.",
    "options": [
      "True",
      "False"
    ],
    "correct": [
      1
    ],
    "explanation": "Scrum prescribes no format. User stories, hypotheses, use cases or plain descriptions are all possible; common attributes are description, order and size.",
    "section": "Product Backlog management"
  },
  {
    "id": 144,
    "area": "Artifacts",
    "type": "single",
    "text": "Who is accountable for making sure the Product Backlog is transparent, visible and understood?",
    "options": [
      "The Product Owner.",
      "The Scrum Master.",
      "The Developers.",
      "The stakeholders."
    ],
    "correct": [
      0
    ],
    "explanation": "Ensuring that the Product Backlog is transparent, visible and understood is part of the Product Owner's accountability for effective Product Backlog management.",
    "section": "Product Backlog management"
  },
  {
    "id": 145,
    "area": "Product Backlog Management",
    "type": "single",
    "text": "The Product Owner asks the Developers to write Product Backlog items. Who is accountable for the result?",
    "options": [
      "The Product Owner.",
      "The Developers who wrote the items.",
      "The Scrum Master.",
      "The whole organisation."
    ],
    "correct": [
      0
    ],
    "explanation": "The Product Owner may delegate Product Backlog work to others but remains accountable.",
    "section": "Product Backlog management"
  },
  {
    "id": 146,
    "area": "Product Backlog Management",
    "type": "single",
    "text": "A senior manager tells the Developers to work on a feature that is near the bottom of the Product Backlog. What should the Scrum Master do?",
    "options": [
      "Help the manager understand the Product Owner's accountability and bring the manager and the Product Owner together.",
      "Tell the Developers to follow the manager – the manager has more authority.",
      "Reorder the Product Backlog to reflect the manager's wish.",
      "Ignore the request."
    ],
    "correct": [
      0
    ],
    "explanation": "For the Product Owner to succeed, the entire organisation must respect their decisions. The Scrum Master helps the organisation understand this and facilitates the conversation.",
    "section": "Product Backlog management"
  },
  {
    "id": 147,
    "area": "Product Backlog Management",
    "type": "multi",
    "text": "Which factors can the Product Owner consider when ordering the Product Backlog? (Choose all that apply – four.)",
    "options": [
      "Value.",
      "Risk.",
      "Dependencies.",
      "Learning opportunities.",
      "The order in which stakeholders submitted the items."
    ],
    "correct": [
      0,
      1,
      2,
      3
    ],
    "explanation": "The Product Owner orders the backlog to best serve the Product Goal. Value, risk, dependencies, learning and cost are all valid considerations; submission order is not.",
    "section": "Product Backlog management"
  },
  {
    "id": 148,
    "area": "Product Backlog Management",
    "type": "single",
    "text": "Who decides how much refinement the Scrum Team does?",
    "options": [
      "The Scrum Team.",
      "The Scrum Master.",
      "The Product Owner alone.",
      "Management, with a fixed percentage of capacity."
    ],
    "correct": [
      0
    ],
    "explanation": "Refinement is an ongoing activity without a prescribed timebox. The Scrum Team decides how and when it happens.",
    "section": "Product Backlog refinement"
  },
  {
    "id": 149,
    "area": "Product Backlog Management",
    "type": "single",
    "text": "The Product Backlog has grown to 800 items, many of them years old. What is the best approach?",
    "options": [
      "The Product Owner removes or merges items that no longer serve the Product Goal.",
      "Keep all items – the backlog must never lose information.",
      "Ask the Developers to estimate every item.",
      "Create a second backlog for old items."
    ],
    "correct": [
      0
    ],
    "explanation": "The Product Backlog should contain what is needed to improve the product. Items that no longer serve the Product Goal reduce transparency and can be removed.",
    "section": "Product Backlog management"
  },
  {
    "id": 150,
    "area": "Product Backlog Management",
    "type": "single",
    "text": "The Developers want to replace an outdated library, which takes a whole Sprint. How does this enter the work?",
    "options": [
      "The Developers make the risk and cost clear; it becomes a Product Backlog item that the Product Owner orders like any other.",
      "The Developers do it secretly as part of other items.",
      "The Scrum Master schedules a technical Sprint.",
      "It is not allowed – only features add value."
    ],
    "correct": [
      0
    ],
    "explanation": "Technical work is made transparent. The Developers explain its value or risk so that the Product Owner can order it sensibly.",
    "section": "Technical debt"
  },
  {
    "id": 151,
    "area": "Product Backlog Management",
    "type": "single",
    "text": "Two important stakeholders want opposite things. Who decides?",
    "options": [
      "The Product Owner, based on the Product Goal and the evidence available.",
      "The stakeholder with the higher position.",
      "The Developers, by vote.",
      "The Scrum Master, as a neutral party."
    ],
    "correct": [
      0
    ],
    "explanation": "The Product Owner represents the needs of many stakeholders and decides. The Scrum Master can facilitate the conversation if needed.",
    "section": "Product Owner"
  },
  {
    "id": 152,
    "area": "Product Backlog Management",
    "type": "tf",
    "text": "The Product Owner can influence the sizing of Product Backlog items by helping the Developers understand trade-offs.",
    "options": [
      "True",
      "False"
    ],
    "correct": [
      0
    ],
    "explanation": "The Developers who will be doing the work are responsible for sizing. The Product Owner may influence them by helping them understand and select trade-offs.",
    "section": "Product Backlog refinement"
  },
  {
    "id": 153,
    "area": "Product Backlog Management",
    "type": "single",
    "text": "Which is the best sign that Product Backlog refinement is working?",
    "options": [
      "In Sprint Planning, the top items are clear and small enough to be Done within one Sprint.",
      "Every item in the backlog has an estimate.",
      "Refinement takes exactly ten percent of the Sprint.",
      "The backlog contains at least six months of work."
    ],
    "correct": [
      0
    ],
    "explanation": "Items that can be Done within one Sprint are deemed ready for selection in Sprint Planning. That is the purpose of refinement.",
    "section": "Product Backlog refinement"
  },
  {
    "id": 154,
    "area": "Product Backlog Management",
    "type": "single",
    "text": "How does the Scrum Master serve the Product Owner in Product Backlog management?",
    "options": [
      "By helping find techniques for effective Product Goal definition and Product Backlog management.",
      "By ordering the Product Backlog when the Product Owner is absent.",
      "By writing the Product Backlog items.",
      "By approving each change to the Product Backlog."
    ],
    "correct": [
      0
    ],
    "explanation": "The Scrum Guide names helping find techniques for effective Product Goal definition and Product Backlog management as a service to the Product Owner.",
    "section": "Scrum Master"
  },
  {
    "id": 155,
    "area": "Product Value",
    "type": "single",
    "text": "Which measure best shows that a product delivers more value than before?",
    "options": [
      "Customers use the new capabilities and their satisfaction rises.",
      "The team's velocity increased.",
      "More features were delivered this quarter.",
      "Developers worked more hours."
    ],
    "correct": [
      0
    ],
    "explanation": "Value shows in outcomes for customers and the organisation, not in output or activity.",
    "section": "Product value and outcomes"
  },
  {
    "id": 156,
    "area": "Product Value",
    "type": "single",
    "text": "Which Key Value Area does release frequency belong to?",
    "options": [
      "Time-to-Market.",
      "Current Value.",
      "Unrealized Value.",
      "Ability to Innovate."
    ],
    "correct": [
      0
    ],
    "explanation": "Time-to-Market describes how quickly the organisation can deliver new value; release frequency, lead time and cycle time are typical measures.",
    "section": "Evidence-Based Management"
  },
  {
    "id": 157,
    "area": "Product Value",
    "type": "single",
    "text": "A product earns good revenue today, but 70 % of the Developers' time goes into maintenance and defects. Which Key Value Area is most at risk?",
    "options": [
      "Ability to Innovate.",
      "Current Value.",
      "Unrealized Value.",
      "Time-to-Market."
    ],
    "correct": [
      0
    ],
    "explanation": "Ability to Innovate measures how effectively the organisation can deliver new capabilities. Maintenance load and technical debt reduce it.",
    "section": "Evidence-Based Management"
  },
  {
    "id": 158,
    "area": "Product Value",
    "type": "single",
    "text": "Market research shows that many potential customers have needs the product does not serve. Which Key Value Area describes this?",
    "options": [
      "Unrealized Value.",
      "Current Value.",
      "Time-to-Market.",
      "Ability to Innovate."
    ],
    "correct": [
      0
    ],
    "explanation": "Unrealized Value is the potential future value the organisation could realise if it met the needs of all potential customers.",
    "section": "Evidence-Based Management"
  },
  {
    "id": 159,
    "area": "Product Value",
    "type": "multi",
    "text": "Which are suitable Key Value Measures in Evidence-Based Management? (Choose two.)",
    "options": [
      "Customer satisfaction.",
      "Lead time from idea to release.",
      "Velocity.",
      "Number of hours worked."
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "Customer satisfaction (Current Value) and lead time (Time-to-Market) measure outcomes and ability. Velocity and hours worked measure output or activity.",
    "section": "Evidence-Based Management"
  },
  {
    "id": 160,
    "area": "Product Value",
    "type": "single",
    "text": "In Evidence-Based Management, how does an organisation move toward a Strategic Goal?",
    "options": [
      "Through small experiments: form a hypothesis, run it, inspect the measures, adapt.",
      "Through a detailed multi-year plan approved in advance.",
      "By maximising the utilisation of every team.",
      "By increasing the number of features per release."
    ],
    "correct": [
      0
    ],
    "explanation": "EBM applies empiricism: Intermediate and Immediate Tactical Goals are pursued through small experiments whose results guide the next step.",
    "section": "Evidence-Based Management"
  },
  {
    "id": 161,
    "area": "Product Value",
    "type": "tf",
    "text": "Evidence-Based Management is part of the Scrum Guide.",
    "options": [
      "True",
      "False"
    ],
    "correct": [
      1
    ],
    "explanation": "EBM is a separate guide from Scrum.org. It complements Scrum with a way to measure and improve value.",
    "section": "Evidence-Based Management"
  },
  {
    "id": 162,
    "area": "Product Value",
    "type": "single",
    "text": "The Product Owner has delivered many features, but usage of the product does not grow. What should the Product Owner do first?",
    "options": [
      "Inspect the evidence and adapt: find out which outcomes the features should cause and test those assumptions.",
      "Ask the Developers to deliver even more features.",
      "Stop all releases until usage grows.",
      "Ask the Scrum Master to increase velocity."
    ],
    "correct": [
      0
    ],
    "explanation": "Output without outcome is not value. The Product Owner treats features as hypotheses and learns from each Increment whether the expected value appeared.",
    "section": "Product value and outcomes"
  },
  {
    "id": 163,
    "area": "Product Value",
    "type": "single",
    "text": "What does a strict Definition of Done contribute to product value?",
    "options": [
      "It keeps the Increment usable and limits technical debt, which protects future value.",
      "Nothing – it only concerns quality, not value.",
      "It guarantees that every feature is valuable.",
      "It replaces the need for a Product Goal."
    ],
    "correct": [
      0
    ],
    "explanation": "A strict Definition of Done makes every Increment usable and prevents hidden debt that would slow down future delivery of value.",
    "section": "Technical debt"
  },
  {
    "id": 164,
    "area": "Product Value",
    "type": "single",
    "text": "Which Key Value Area is described by «How much value does the product deliver to customers today?»",
    "options": [
      "Current Value.",
      "Unrealized Value.",
      "Time-to-Market.",
      "Ability to Innovate."
    ],
    "correct": [
      0
    ],
    "explanation": "Current Value reveals the value the product delivers today, for example through customer satisfaction and usage.",
    "section": "Evidence-Based Management"
  },
  {
    "id": 165,
    "area": "Coaching",
    "type": "single",
    "text": "A Developer asks the Scrum Master how to solve a technical problem. The Scrum Master suspects the team could find the answer itself. Which stance fits best?",
    "options": [
      "Coaching: ask questions that help the team find its own solution.",
      "Teaching: explain the solution step by step.",
      "Mentoring: tell the Developer what the Scrum Master did in a similar case.",
      "Managing: assign the problem to the most experienced Developer."
    ],
    "correct": [
      0
    ],
    "explanation": "Coaching helps people find their own answers. Teaching and mentoring fit when knowledge is missing; managing contradicts self-management.",
    "section": "Coaching, teaching and mentoring"
  },
  {
    "id": 166,
    "area": "Coaching",
    "type": "single",
    "text": "A new team does not know the Scrum events at all. Which stance should the Scrum Master take first?",
    "options": [
      "Teaching: explain the purpose and rules of the events.",
      "Coaching: ask the team what it thinks the events are for.",
      "Facilitating: run the events and say nothing.",
      "Observing: wait until the team asks."
    ],
    "correct": [
      0
    ],
    "explanation": "When knowledge is missing, teaching is the right stance. Coaching works once people have something to build on.",
    "section": "Coaching, teaching and mentoring"
  },
  {
    "id": 167,
    "area": "Coaching",
    "type": "multi",
    "text": "How does the Scrum Master serve the organisation? (Choose two.)",
    "options": [
      "Leading, training and coaching the organisation in its Scrum adoption.",
      "Removing barriers between stakeholders and Scrum Teams.",
      "Reporting the performance of each Developer to management.",
      "Approving the organisation's product strategy."
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "The Scrum Master leads, trains and coaches the organisation in its Scrum adoption and removes barriers between stakeholders and Scrum Teams, among other services.",
    "section": "Scrum Master"
  },
  {
    "id": 168,
    "area": "Coaching",
    "type": "single",
    "text": "The Product Owner struggles to express a clear Product Goal. What is the best help from the Scrum Master?",
    "options": [
      "Coach the Product Owner and offer techniques for defining and communicating a Product Goal.",
      "Write the Product Goal for the Product Owner.",
      "Ask management to define it.",
      "Let the Developers define it instead."
    ],
    "correct": [
      0
    ],
    "explanation": "The Scrum Master serves the Product Owner by helping find techniques for effective Product Goal definition; the Product Goal stays the Product Owner's.",
    "section": "Scrum Master"
  },
  {
    "id": 169,
    "area": "Coaching",
    "type": "single",
    "text": "What is the goal of coaching a Scrum Team?",
    "options": [
      "A team that improves on its own and needs the Scrum Master less over time.",
      "A team that always asks the Scrum Master before deciding.",
      "Faster delivery of the Scrum Master's ideas.",
      "Full compliance with a fixed set of practices."
    ],
    "correct": [
      0
    ],
    "explanation": "Coaching aims at self-management: the team grows its own ability to solve problems and improve.",
    "section": "Coaching, teaching and mentoring"
  },
  {
    "id": 170,
    "area": "Coaching",
    "type": "single",
    "text": "Managers keep telling the team how to do its work. What should the Scrum Master do?",
    "options": [
      "Coach the managers on self-management and on how they can support the team instead.",
      "Tell the team to ignore the managers.",
      "Escalate to the CEO immediately.",
      "Accept it – managers have the final say on how work is done."
    ],
    "correct": [
      0
    ],
    "explanation": "The Scrum Master helps employees and stakeholders understand and enact an empirical approach – including how managers can support self-managing teams.",
    "section": "Self-managing teams"
  },
  {
    "id": 171,
    "area": "Stakeholders & Customers",
    "type": "single",
    "text": "The Developers need details about a requirement from a customer. What is correct?",
    "options": [
      "They may talk to the customer directly; the Product Owner remains accountable for the Product Backlog.",
      "They must always go through the Product Owner.",
      "They must ask the Scrum Master to arrange a formal meeting.",
      "Contact with customers is not allowed during a Sprint."
    ],
    "correct": [
      0
    ],
    "explanation": "Scrum does not forbid direct contact. Collaboration with stakeholders helps the Developers; decisions about the Product Backlog stay with the Product Owner.",
    "section": "Stakeholders and customers"
  },
  {
    "id": 172,
    "area": "Stakeholders & Customers",
    "type": "single",
    "text": "Stakeholders rarely attend the Sprint Review. What should the Scrum Master do?",
    "options": [
      "Help the Product Owner find out why and make the Sprint Review valuable for stakeholders, for example by showing a working Increment and discussing what to do next.",
      "Cancel the Sprint Review until stakeholders have time.",
      "Send the stakeholders a status report instead.",
      "Hold the Sprint Review without stakeholders – it is a team event."
    ],
    "correct": [
      0
    ],
    "explanation": "The Sprint Review is a working session with stakeholders. The Scrum Master facilitates stakeholder collaboration as requested or needed.",
    "section": "Sprint Review"
  },
  {
    "id": 173,
    "area": "Stakeholders & Customers",
    "type": "multi",
    "text": "What happens at the Sprint Review? (Choose two.)",
    "options": [
      "The Scrum Team and stakeholders review what was accomplished and what changed in the environment.",
      "Attendees collaborate on what to do next; the Product Backlog may be adjusted.",
      "The stakeholders formally accept or reject each item.",
      "The team reviews its own way of working."
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "The Sprint Review inspects the outcome of the Sprint and determines future adaptations. Improving the way of working belongs to the Sprint Retrospective.",
    "section": "Sprint Review"
  },
  {
    "id": 174,
    "area": "Stakeholders & Customers",
    "type": "single",
    "text": "Who should be invited to the Sprint Review?",
    "options": [
      "Key stakeholders invited by the Scrum Team, such as customers, users and management.",
      "Only the Scrum Team.",
      "Only the Product Owner and management.",
      "Everyone in the organisation – attendance is mandatory."
    ],
    "correct": [
      0
    ],
    "explanation": "The Scrum Team presents the results of its work to key stakeholders. Who is invited depends on the product.",
    "section": "Sprint Review"
  },
  {
    "id": 175,
    "area": "Stakeholders & Customers",
    "type": "single",
    "text": "A stakeholder is unhappy with the order of the Product Backlog. What is the best next step?",
    "options": [
      "Talk to the Product Owner and bring information that might change the order.",
      "Ask the Developers to work on their item first.",
      "Ask the Scrum Master to change the order.",
      "Wait for the Sprint Retrospective to raise it."
    ],
    "correct": [
      0
    ],
    "explanation": "Those wanting to change the Product Backlog do so by trying to convince the Product Owner.",
    "section": "Stakeholders and customers"
  },
  {
    "id": 176,
    "area": "Stakeholders & Customers",
    "type": "tf",
    "text": "The Scrum Master facilitates stakeholder collaboration as requested or needed.",
    "options": [
      "True",
      "False"
    ],
    "correct": [
      0
    ],
    "explanation": "Facilitating stakeholder collaboration as requested or needed is one of the Scrum Master's services to the Product Owner.",
    "section": "Scrum Master"
  },
  {
    "id": 177,
    "area": "Done",
    "type": "single",
    "text": "At the end of the Sprint one item is fully coded but not tested, as the Definition of Done requires. What happens to it?",
    "options": [
      "It is not part of the Increment and returns to the Product Backlog for the Product Owner to order.",
      "It is shown at the Sprint Review as «almost done».",
      "It is automatically the first item of the next Sprint.",
      "The Definition of Done is relaxed for this one item."
    ],
    "correct": [
      0
    ],
    "explanation": "If an item does not meet the Definition of Done, it cannot be released or even presented at the Sprint Review. It returns to the Product Backlog.",
    "section": "Increment and Definition of Done"
  },
  {
    "id": 178,
    "area": "Done",
    "type": "tf",
    "text": "Several Scrum Teams working on the same product may each define their own Definition of Done.",
    "options": [
      "True",
      "False"
    ],
    "correct": [
      1
    ],
    "explanation": "If multiple Scrum Teams work together on a product, they must mutually define and comply with the same Definition of Done.",
    "section": "Increment and Definition of Done"
  },
  {
    "id": 179,
    "area": "Done",
    "type": "single",
    "text": "Why does a weak Definition of Done make release forecasts unreliable?",
    "options": [
      "Undone work stays hidden, so finished work looks larger than it is and the remaining work grows later.",
      "It does not – forecasts depend only on estimates.",
      "Because the Product Owner cannot release anything.",
      "Because the Sprints become longer."
    ],
    "correct": [
      0
    ],
    "explanation": "Forecasts rest on what has really been finished. Hidden undone work makes every chart look better than reality.",
    "section": "Forecasting and release planning"
  },
  {
    "id": 180,
    "area": "Done",
    "type": "single",
    "text": "When is an Increment born?",
    "options": [
      "The moment a Product Backlog item meets the Definition of Done.",
      "At the Sprint Review.",
      "When the Product Owner accepts the item.",
      "At the end of the Sprint."
    ],
    "correct": [
      0
    ],
    "explanation": "The moment a Product Backlog item meets the Definition of Done, an Increment is born.",
    "section": "Increment and Definition of Done"
  }
];
