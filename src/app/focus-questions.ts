import { Question } from './question.model';

/**
 * Additional situation questions: weak focus areas (ids 121–180) and topics of the Scrum.org learning
 * series (from 181). Written for this app; generated from apps/banks/psm_focus.py and psm_series.py –
 * edit there and run apps/tools/make_focus.py.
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
  },
  {
    "id": 181,
    "area": "Empiricism",
    "type": "single",
    "text": "Everyone agrees on a problem, but the solution is not obvious. Experts can analyse it and then predict the result. What kind of problem is this?",
    "options": [
      "Complicated.",
      "Simple.",
      "Complex.",
      "Chaotic."
    ],
    "correct": [
      0
    ],
    "explanation": "Complicated problems can be solved by expert analysis; the outcome is predictable afterwards. Complex problems need experiments because cause and effect are clear only in hindsight.",
    "section": "What Scrum is – and is not"
  },
  {
    "id": 182,
    "area": "Empiricism",
    "type": "single",
    "text": "Why is trust important for empiricism?",
    "options": [
      "Without trust, people hide bad news and avoid bold experiments, so transparency and learning suffer.",
      "Trust replaces the need for inspection.",
      "Trust allows managers to skip the Sprint Review.",
      "Trust is a Scrum Value and therefore mandatory."
    ],
    "correct": [
      0
    ],
    "explanation": "Empirical teams take risks and seek feedback. If a failed hypothesis leads to blame, people stop experimenting and stop making problems visible.",
    "section": "Empiricism"
  },
  {
    "id": 183,
    "area": "Empiricism",
    "type": "single",
    "text": "An experiment shows that a team's hypothesis about customer behaviour was wrong. How should this be seen?",
    "options": [
      "As a result: the team has learned something it did not know before.",
      "As a failure of the Developer who proposed it.",
      "As a sign that the team should plan more before experimenting.",
      "As a reason to stop experimenting."
    ],
    "correct": [
      0
    ],
    "explanation": "A disproved hypothesis is valuable evidence. Treating it as failure discourages the experiments empiricism depends on.",
    "section": "Empiricism"
  },
  {
    "id": 184,
    "area": "Done",
    "type": "single",
    "text": "What is the difference between the Definition of Done and acceptance criteria?",
    "options": [
      "The Definition of Done applies to the whole Increment; acceptance criteria apply to one Product Backlog item.",
      "They are the same thing with different names.",
      "Acceptance criteria are part of the Scrum Guide; the Definition of Done is not.",
      "The Definition of Done applies only to the last Sprint before a release."
    ],
    "correct": [
      0
    ],
    "explanation": "The Definition of Done is a commitment for the Increment. Acceptance criteria are a complementary practice that describe what a single item must do.",
    "section": "A good Definition of Done"
  },
  {
    "id": 185,
    "area": "Done",
    "type": "multi",
    "text": "Which are signs of a Definition of Done that does not work well? (Choose three.)",
    "options": [
      "Nobody knows where to find it.",
      "It is so ambitious that the team cannot meet it with its current infrastructure.",
      "It was imposed without the team's involvement.",
      "It covers both technical and business readiness.",
      "It is visible on the team board."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "explanation": "A Definition of Done that is hidden, unachievable, too low, too heavy or imposed tends to be ignored. Covering business and technical readiness and being visible are signs of a good one.",
    "section": "A good Definition of Done"
  },
  {
    "id": 186,
    "area": "Done",
    "type": "single",
    "text": "The Developers want feedback from a stakeholder on a feature that is not Done yet. What is appropriate?",
    "options": [
      "Ask for feedback, making clear that the work is not Done and not part of the Increment – outside the Sprint Review presentation.",
      "Present it at the Sprint Review as part of the Increment.",
      "Never show unfinished work to anyone.",
      "Ask the Product Owner to approve a temporary weaker Definition of Done."
    ],
    "correct": [
      0
    ],
    "explanation": "Frequent feedback is welcome in Scrum. Only Done work is presented at the Sprint Review, but the team can seek feedback on unfinished work at other times, clearly labelled as not Done.",
    "section": "A good Definition of Done"
  },
  {
    "id": 187,
    "area": "Done",
    "type": "single",
    "text": "When is the best time to strengthen the Definition of Done?",
    "options": [
      "Typically in the Sprint Retrospective, but the team does not have to wait if a change is clearly needed.",
      "Only at the start of a new release.",
      "Only when management approves it.",
      "Never during a Sprint."
    ],
    "correct": [
      0
    ],
    "explanation": "The Sprint Retrospective explicitly inspects the Definition of Done. A clearly needed improvement can also be made as soon as it is practical.",
    "section": "A good Definition of Done"
  },
  {
    "id": 188,
    "area": "Done",
    "type": "single",
    "text": "Which describes a good Definition of Done?",
    "options": [
      "It covers everything needed for the Increment to be usable – technical and business readiness.",
      "It lists only the coding standards.",
      "It is different for each Product Backlog item.",
      "It is written by the Product Owner alone."
    ],
    "correct": [
      0
    ],
    "explanation": "A good Definition of Done includes product qualities (usability, compliance, documentation) as well as development practices (testing, integration).",
    "section": "A good Definition of Done"
  },
  {
    "id": 189,
    "area": "Self-Managing Teams",
    "type": "single",
    "text": "An organisation introduces self-managing Scrum Teams. What happens to managers?",
    "options": [
      "They shift from directing teams to supporting them, for example with budget, equipment and cooperation from other departments.",
      "They are no longer needed anywhere in the organisation.",
      "They continue to assign tasks to the Developers.",
      "They become Scrum Masters automatically."
    ],
    "correct": [
      0
    ],
    "explanation": "A Scrum Team needs no manager to direct its work, but the organisation still needs management – in a supporting role.",
    "section": "Self-managing teams"
  },
  {
    "id": 190,
    "area": "Self-Managing Teams",
    "type": "single",
    "text": "A stakeholder stops giving feedback, saying the team is self-managing and should decide everything itself. What is the issue?",
    "options": [
      "The stakeholder neglects their part: self-management does not mean the team works without feedback and guidance.",
      "There is no issue – this is how self-management works.",
      "The team should stop asking stakeholders.",
      "The Scrum Master should give the feedback instead."
    ],
    "correct": [
      0
    ],
    "explanation": "Self-managing teams still need feedback and guidance from stakeholders. Withholding it in the name of self-management abandons a responsibility.",
    "section": "Self-managing teams"
  },
  {
    "id": 191,
    "area": "Self-Managing Teams",
    "type": "tf",
    "text": "A self-managing Scrum Team must have every specialist skill in-house and never ask for outside help.",
    "options": [
      "True",
      "False"
    ],
    "correct": [
      1
    ],
    "explanation": "Complex work often needs specialists shared between teams. A self-managing team decides how to involve them.",
    "section": "Self-managing teams"
  },
  {
    "id": 192,
    "area": "Facilitation",
    "type": "multi",
    "text": "Which are facilitation principles described by Scrum.org? (Choose three.)",
    "options": [
      "Participatory.",
      "Purposeful.",
      "Healthy.",
      "Directive.",
      "Hierarchical."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "explanation": "The five principles are participatory, healthy, transparency, process and purposeful. They complement the Scrum Values.",
    "section": "Facilitation"
  },
  {
    "id": 193,
    "area": "Facilitation",
    "type": "tf",
    "text": "Only the Scrum Master may facilitate Scrum events.",
    "options": [
      "True",
      "False"
    ],
    "correct": [
      1
    ],
    "explanation": "Facilitation is a skill. Anyone in the Scrum Team can facilitate; the Developers, for example, often facilitate their own Daily Scrum.",
    "section": "Facilitation"
  },
  {
    "id": 194,
    "area": "Facilitation",
    "type": "single",
    "text": "Before a refinement workshop, what should a facilitator make sure of first?",
    "options": [
      "That the session has a clear objective the participants agree on.",
      "That the Product Owner has already decided all answers.",
      "That the session takes exactly one hour.",
      "That only senior Developers attend."
    ],
    "correct": [
      0
    ],
    "explanation": "The principle «purposeful»: each session needs a clear objective that everyone works toward.",
    "section": "Facilitation"
  },
  {
    "id": 195,
    "area": "Facilitation",
    "type": "single",
    "text": "In a Sprint Review, stakeholders keep reacting to each other's comments without listening. Which facilitation focus fits?",
    "options": [
      "Create an engaged, participative working session that encourages listening before reacting.",
      "End the Sprint Review early.",
      "Let the Product Owner speak alone to avoid discussion.",
      "Replace the Review with a written report."
    ],
    "correct": [
      0
    ],
    "explanation": "In the Sprint Review the facilitation focus is a participative working session; active listening and empathy help the group collaborate.",
    "section": "Facilitation"
  },
  {
    "id": 196,
    "area": "Coaching",
    "type": "single",
    "text": "What is the key difference between coaching and mentoring?",
    "options": [
      "A coach stays neutral and shares no own advice or experience; a mentor shares experience and advice.",
      "A coach works only with individuals; a mentor works only with teams.",
      "A mentor asks questions; a coach gives answers.",
      "There is no difference."
    ],
    "correct": [
      0
    ],
    "explanation": "Coaching helps the coachee find their own way, without the coach's opinions. Mentoring passes on the mentor's own experience.",
    "section": "Coaching, teaching and mentoring"
  },
  {
    "id": 197,
    "area": "Coaching",
    "type": "single",
    "text": "The Scrum Master sees that the team is close to finding a good solution on its own and deliberately does not intervene. Which choice of the Scrum.org skill wheel is this?",
    "options": [
      "Actively Do Nothing.",
      "Take Action.",
      "Teacher.",
      "Uphold Scrum."
    ],
    "correct": [
      0
    ],
    "explanation": "Actively doing nothing is a deliberate choice: it leaves room for the team to learn and decide itself.",
    "section": "Coaching, teaching and mentoring"
  },
  {
    "id": 198,
    "area": "Coaching",
    "type": "multi",
    "text": "Which are coaching principles? (Choose two.)",
    "options": [
      "Neutral: unbiased and non-judgemental.",
      "Intentional: working toward the coachee's goals, not the coach's agenda.",
      "Directive: telling the coachee the best solution.",
      "Evaluative: grading the coachee's performance."
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "The coaching principles are intentional, neutral, agreed, systemic and ethical.",
    "section": "Coaching, teaching and mentoring"
  },
  {
    "id": 199,
    "area": "Coaching",
    "type": "single",
    "text": "Which question best fits a coaching conversation?",
    "options": [
      "«What would a good outcome look like for you?»",
      "«Why didn't you do what I suggested?»",
      "«Shall I tell you how I solved this in my last team?»",
      "«Don't you think you should test earlier?»"
    ],
    "correct": [
      0
    ],
    "explanation": "Powerful coaching questions are short, open and neutral. Leading questions and own stories belong to other stances, such as mentoring.",
    "section": "Coaching, teaching and mentoring"
  },
  {
    "id": 200,
    "area": "Product Value",
    "type": "single",
    "text": "When does a Scrum Team actually create value for customers?",
    "options": [
      "When an Increment is released and used.",
      "When an item meets the Definition of Done.",
      "When the Sprint Review is finished.",
      "When the Product Backlog is refined."
    ],
    "correct": [
      0
    ],
    "explanation": "Done work is releasable, but value appears only when the Increment reaches users and they use it.",
    "section": "Product value and outcomes"
  },
  {
    "id": 201,
    "area": "Product Value",
    "type": "multi",
    "text": "Which are kinds of product value? (Choose three.)",
    "options": [
      "Customer outcomes.",
      "Business impact.",
      "Societal benefit.",
      "Number of story points delivered.",
      "Hours worked by the team."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "explanation": "A product can be valuable through customer outcomes, business impact and benefits to society. Story points and hours are measures of activity, not value.",
    "section": "Product value and outcomes"
  },
  {
    "id": 202,
    "area": "Product Value",
    "type": "single",
    "text": "Customers keep asking for a feature. What should the Product Owner keep in mind?",
    "options": [
      "A request does not prove value; validate whether customers will actually use it.",
      "Every customer request must be built.",
      "Requests from customers are always more valuable than internal ideas.",
      "Requests should be ignored until a survey confirms them."
    ],
    "correct": [
      0
    ],
    "explanation": "Assuming that a request equals value is a common mistake. People ask for things they will not use; small experiments show what really helps.",
    "section": "Product value and outcomes"
  },
  {
    "id": 203,
    "area": "Product Value",
    "type": "single",
    "text": "What does a high Net Promoter Score tell the Product Owner?",
    "options": [
      "That the product has some value for customers – but not which features create it.",
      "Exactly which features to build next.",
      "That the Definition of Done is strict enough.",
      "That the team's velocity is high."
    ],
    "correct": [
      0
    ],
    "explanation": "Satisfaction surveys and NPS are lagging, aggregate measures. They show that value exists, not where it comes from.",
    "section": "Product value and outcomes"
  },
  {
    "id": 204,
    "area": "Product Value",
    "type": "single",
    "text": "How can a Product Owner best find out whether there is more value to pursue?",
    "options": [
      "Observe users and interview them about what they cannot yet achieve – the satisfaction gap.",
      "Count the remaining items in the Product Backlog.",
      "Ask the Developers which features are fun to build.",
      "Compare velocity with other teams."
    ],
    "correct": [
      0
    ],
    "explanation": "The satisfaction gap between the experience customers have and the one they want shows Unrealized Value. Interviews allow follow-up questions that surveys do not.",
    "section": "Product value and outcomes"
  },
  {
    "id": 205,
    "area": "Product Value",
    "type": "tf",
    "text": "Adding more Developers to a team is a reliable way to deliver value faster.",
    "options": [
      "True",
      "False"
    ],
    "correct": [
      1
    ],
    "explanation": "Onboarding and reorganisation usually slow a team down at first. Adding people is a common mistake when seeking more value.",
    "section": "Product value and outcomes"
  },
  {
    "id": 206,
    "area": "Product Backlog Management",
    "type": "single",
    "text": "Which is the best Product Goal?",
    "options": [
      "Within six months, half of our users complete their tax return online without calling support.",
      "Build the login page, the upload page and the report page.",
      "Keep the Developers busy for the next year.",
      "Implement all items in the Product Backlog."
    ],
    "correct": [
      0
    ],
    "explanation": "A good Product Goal is aligned with the vision, clear, outcome-oriented and measurable. A feature list or «do everything» is not.",
    "section": "Product Goal and what belongs in the backlog"
  },
  {
    "id": 207,
    "area": "Product Backlog Management",
    "type": "single",
    "text": "A stakeholder brings a detailed technical solution and wants it added to the Product Backlog. What is the best approach for the Product Owner?",
    "options": [
      "Understand the underlying problem and bring that to the Developers, who can propose how to solve it.",
      "Add the solution exactly as described.",
      "Reject it because stakeholders may not make proposals.",
      "Ask the Scrum Master to estimate it."
    ],
    "correct": [
      0
    ],
    "explanation": "Bringing problems instead of ready-made solutions gives more perspectives and gives the Developers ownership of the how.",
    "section": "Product Goal and what belongs in the backlog"
  },
  {
    "id": 208,
    "area": "Product Backlog Management",
    "type": "single",
    "text": "Some items have been in the Product Backlog for two years without ever reaching the top. What should the Product Owner do?",
    "options": [
      "Check with stakeholders whether they are still needed, and remove them if not.",
      "Move them to the top so they are finally done.",
      "Keep them – deleting backlog items is not allowed.",
      "Ask the Developers to do them in their spare time."
    ],
    "correct": [
      0
    ],
    "explanation": "A lean Product Backlog is easier to understand. Long-standing items should be reviewed for relevance.",
    "section": "Product Goal and what belongs in the backlog"
  },
  {
    "id": 209,
    "area": "Product Backlog Management",
    "type": "single",
    "text": "Why should large Product Backlog items be broken down?",
    "options": [
      "Smaller slices of value are easier to understand, more likely to be Done in one Sprint, give faster feedback and can be ordered separately.",
      "Because Scrum requires every item to be one day of work.",
      "So that more items can be counted as progress.",
      "So that each Developer gets an item of their own."
    ],
    "correct": [
      0
    ],
    "explanation": "Splitting creates shared understanding and flexibility; the Product Owner can deliver the most valuable slice first.",
    "section": "Product Goal and what belongs in the backlog"
  },
  {
    "id": 210,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "A burn-down chart for the release has stayed flat for three Sprints. What can you conclude?",
    "options": [
      "Not much on its own: the team may have finished nothing, or finished as much work as was added to the scope.",
      "The team has finished nothing.",
      "The team is working at its maximum velocity.",
      "The Product Owner has stopped refining."
    ],
    "correct": [
      0
    ],
    "explanation": "A burn-down hides scope changes. A burn-up chart with a separate scope line shows whether work was completed and scope grew at the same time.",
    "section": "Forecasting and release planning"
  },
  {
    "id": 211,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "How should a product roadmap be used in Scrum?",
    "options": [
      "As a flexible, deliberately incomplete picture of direction, goals and opportunities that changes as the team learns.",
      "As a fixed plan of content and dates for the next year.",
      "As a replacement for the Product Backlog.",
      "As a contract with stakeholders."
    ],
    "correct": [
      0
    ],
    "explanation": "Used as a visual project plan with fixed scope and dates, a roadmap becomes an anti-pattern.",
    "section": "Forecasting and release planning"
  },
  {
    "id": 212,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Which forecast expresses uncertainty most clearly?",
    "options": [
      "«85 % chance by 12 March, 50 % chance by 28 February.»",
      "«We will be done on 1 March.»",
      "«We need exactly 240 story points.»",
      "«About two months, as promised.»"
    ],
    "correct": [
      0
    ],
    "explanation": "A probabilistic forecast, usually based on historical data and Monte Carlo simulation, states the likelihood of different dates.",
    "section": "Forecasting and release planning"
  },
  {
    "id": 213,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Where should release planning start?",
    "options": [
      "With the why: which outcomes the release should achieve for customers.",
      "With a list of all features to build.",
      "With the release date set by management.",
      "With the velocity of the team."
    ],
    "correct": [
      0
    ],
    "explanation": "Release planning starts from the value to be created – the Unrealized Value or satisfaction gap – and then asks what to include, when, and how to measure success.",
    "section": "Forecasting and release planning"
  },
  {
    "id": 214,
    "area": "Stakeholders & Customers",
    "type": "single",
    "text": "Who in the Scrum Team is responsible for collaborating with stakeholders?",
    "options": [
      "The whole Scrum Team.",
      "Only the Product Owner.",
      "Only the Scrum Master.",
      "Only the Developers."
    ],
    "correct": [
      0
    ],
    "explanation": "Stakeholder collaboration is a whole-team effort; the Product Owner remains accountable for the Product Backlog.",
    "section": "Stakeholders and customers"
  },
  {
    "id": 215,
    "area": "Stakeholders & Customers",
    "type": "multi",
    "text": "Which groups count as stakeholders? (Choose three.)",
    "options": [
      "Customers and users.",
      "Internal functions such as finance or compliance.",
      "Partners such as suppliers.",
      "Only people who attend the Sprint Review.",
      "Only the people who pay for the product."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "explanation": "Stakeholders are everyone affected by the product's outcome who cares about its success: customers, internal stakeholders, partners and influencers.",
    "section": "Stakeholders and customers"
  },
  {
    "id": 216,
    "area": "Stakeholders & Customers",
    "type": "single",
    "text": "Stakeholders want a firm release date and a fixed feature list. What is the best response?",
    "options": [
      "Explain that complex work is discovered step by step, offer frequent delivery and inspection at each Sprint Review, and share forecasts clearly marked as estimates.",
      "Promise the date and the list to keep them satisfied.",
      "Refuse to give any information about the future.",
      "Ask the Developers to work overtime to meet the date."
    ],
    "correct": [
      0
    ],
    "explanation": "Scrum delivers value early and often and makes progress visible. Forecasts and roadmaps help, but they are estimates, not promises.",
    "section": "Stakeholders and customers"
  }
];
