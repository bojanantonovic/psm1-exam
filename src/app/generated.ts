import { Question } from './question.model';

/** Term questions generated from the refresher of the book series – do not edit by hand. */
export const GENERATED: readonly Question[] = [
  {
    "id": 1001,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Agile»?",
    "options": [
      "Leadership that enables others instead of commanding them.",
      "The product grows in usable pieces, each adding to what exists.",
      "A regular, predictable rhythm of work and events; in Scrum created by Sprints of consistent length.",
      "Umbrella term for ways of working based on the values and principles of the … Manifesto (2001); not a method itself."
    ],
    "correct": [
      3
    ],
    "explanation": "Agile: Umbrella term for ways of working based on the values and principles of the Agile Manifesto (2001); not a method itself. Scrum and Kanban are ways to put agility into practice.",
    "section": "Refresher: Agile"
  },
  {
    "id": 1002,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Manifesto for Agile Software Development»?",
    "options": [
      "The benefit a product creates for customers, users and the organisation.",
      "Copying the visible rituals of agile work without understanding their purpose – after Feynman's «cargo cult science»",
      "Written in February 2001 by seventeen practitioners, among them Schwaber and Sutherland.",
      "A regular, predictable rhythm of work and events; in Scrum created by Sprints of consistent length."
    ],
    "correct": [
      2
    ],
    "explanation": "Manifesto for Agile Software Development: Written in February 2001 by seventeen practitioners, among them Schwaber and Sutherland. Four value pairs: individuals and interactions over processes and tools, working software over comprehensive documentation, customer collaboration over contract negotiation, responding to change over following a plan.",
    "section": "Refresher: Manifesto for Agile Software Development"
  },
  {
    "id": 1003,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Agile principles»?",
    "options": [
      "Complicated: experts can work out the answer in advance.",
      "John Cutler's term (2016) for an organisation that measures success by features shipped, not by the value they create.",
      "Twelve principles behind the manifesto, e.g. early and continuous delivery, welcoming change, frequent delivery, working software as the measure of progress, sustainable pace, technical excellence, simplicity, self-organising teams, …",
      "Using velocity to compare teams or judge performance."
    ],
    "correct": [
      2
    ],
    "explanation": "Agile principles: Twelve principles behind the manifesto, e.g. early and continuous delivery, welcoming change, frequent delivery, working software as the measure of progress, sustainable pace, technical excellence, simplicity, self-organising teams, regular reflection.",
    "section": "Refresher: Agile principles"
  },
  {
    "id": 1004,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Iterative»?",
    "options": [
      "Principle that a decision is taken at the lowest level able to take it well; the higher level helps where the lower cannot, but does not take over.",
      "John Cutler's term (2016) for an organisation that measures success by features shipped, not by the value they create.",
      "Leadership that enables others instead of commanding them.",
      "Work in repeated cycles in which the result is revised and improved each time."
    ],
    "correct": [
      3
    ],
    "explanation": "Iterative: Work in repeated cycles in which the result is revised and improved each time. Answers «how do we learn and improve?». Alone, it risks endless polishing without finishing anything usable.",
    "section": "Refresher: Iterative"
  },
  {
    "id": 1005,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Incremental»?",
    "options": [
      "The product grows in usable pieces, each adding to what exists.",
      "Umbrella term for ways of working based on the values and principles of the … Manifesto (2001); not a method itself.",
      "A person called Product Owner who may not decide, because the real decisions are made elsewhere.",
      "A pace the team can keep up indefinitely, without overtime as the norm (agile principle 8)."
    ],
    "correct": [
      0
    ],
    "explanation": "Incremental: The product grows in usable pieces, each adding to what exists. Answers «how do we deliver value early?». Scrum is iterative and incremental at once: every Sprint is an iteration and produces at least one Increment, to optimise predictability and control risk.",
    "section": "Refresher: Incremental"
  },
  {
    "id": 1006,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Subsidiarity»?",
    "options": [
      "Twelve principles behind the manifesto, e.g. early and continuous delivery, welcoming change, frequent delivery, working software as the measure of progress, sustainable pace, technical excellence, simplicity, self-organising teams, …",
      "Term from Dave West at Forrester (2011): Sprints in the middle, but analysis up front and testing and release at the end remain sequential phases.",
      "Principle that a decision is taken at the lowest level able to take it well; the higher level helps where the lower cannot, but does not take over.",
      "The product grows in usable pieces, each adding to what exists."
    ],
    "correct": [
      2
    ],
    "explanation": "Subsidiarity: Principle that a decision is taken at the lowest level able to take it well; the higher level helps where the lower cannot, but does not take over. From Catholic social teaching (1931), practised in Swiss federalism. Not a Scrum Guide term, but it describes self-management: Developers decide the «how», the Product Owner the «what» and order, the organisation removes what the team cannot.",
    "section": "Refresher: Subsidiarity"
  },
  {
    "id": 1007,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Empirical versus predictive»?",
    "options": [
      "A framework provides structure and leaves the practices open; a methodology prescribes them.",
      "Principle that a decision is taken at the lowest level able to take it well; the higher level helps where the lower cannot, but does not take over.",
      "A person called Product Owner who may not decide, because the real decisions are made elsewhere.",
      "Empirical (adaptive): decide on the basis of what is observed and adjust."
    ],
    "correct": [
      3
    ],
    "explanation": "Empirical versus predictive: Empirical (adaptive): decide on the basis of what is observed and adjust. Predictive (plan-driven): plan everything up front and follow the plan – suitable for well-known work.",
    "section": "Refresher: Empirical versus predictive"
  },
  {
    "id": 1008,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Waterfall»?",
    "options": [
      "John Cutler's term (2016) for an organisation that measures success by features shipped, not by the value they create.",
      "A small waterfall inside every Sprint: analysis, then coding, then testing crammed into the last days; items end «done except testing».",
      "The product grows in usable pieces, each adding to what exists.",
      "Sequential phases – requirements, design, build, test, operation – each finished before the next starts; feedback from users comes late."
    ],
    "correct": [
      3
    ],
    "explanation": "Waterfall: Sequential phases – requirements, design, build, test, operation – each finished before the next starts; feedback from users comes late.",
    "section": "Refresher: Waterfall"
  },
  {
    "id": 1009,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Complicated versus complex»?",
    "options": [
      "Term from Dave West at Forrester (2011): Sprints in the middle, but analysis up front and testing and release at the end remain sequential phases.",
      "Using velocity to compare teams or judge performance.",
      "A small, inexpensive trial whose failure teaches something without causing serious damage.",
      "Complicated: experts can work out the answer in advance."
    ],
    "correct": [
      3
    ],
    "explanation": "Complicated versus complex: Complicated: experts can work out the answer in advance. Complex: cause and effect become clear only in hindsight. Scrum is made for complex work.",
    "section": "Refresher: Complicated versus complex"
  },
  {
    "id": 1010,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Cadence»?",
    "options": [
      "Using velocity to compare teams or judge performance.",
      "The smallest product with which a hypothesis about value can be tested with real users.",
      "Leadership that enables others instead of commanding them.",
      "A regular, predictable rhythm of work and events; in Scrum created by Sprints of consistent length."
    ],
    "correct": [
      3
    ],
    "explanation": "Cadence: A regular, predictable rhythm of work and events; in Scrum created by Sprints of consistent length.",
    "section": "Refresher: Cadence"
  },
  {
    "id": 1011,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Emergence»?",
    "options": [
      "A small waterfall inside every Sprint: analysis, then coding, then testing crammed into the last days; items end «done except testing».",
      "Requirements, design and plans become clear during the work rather than being fixed in advance; the Product Backlog and Sprint Backlog are emergent.",
      "Term from Scrum.org trainers for teams that look like Scrum from the outside but deliver no valuable, usable Increment and get no real feedback.",
      "Complicated: experts can work out the answer in advance."
    ],
    "correct": [
      1
    ],
    "explanation": "Emergence: Requirements, design and plans become clear during the work rather than being fixed in advance; the Product Backlog and Sprint Backlog are emergent.",
    "section": "Refresher: Emergence"
  },
  {
    "id": 1012,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Feedback loop»?",
    "options": [
      "The cycle from action to observed result to the next decision.",
      "Martin Fowler's term (2009) for Scrum events without technical practices: the code base decays and every Sprint delivers less.",
      "Principle that a decision is taken at the lowest level able to take it well; the higher level helps where the lower cannot, but does not take over.",
      "Scrum.org's name for bending a Scrum rule so that a problem no longer hurts: «We use Scrum, but (reason), so (workaround)»."
    ],
    "correct": [
      0
    ],
    "explanation": "Feedback loop: The cycle from action to observed result to the next decision. Shorter loops mean faster learning: Daily Scrum (one day), Sprint (at most one month), release (market).",
    "section": "Refresher: Feedback loop"
  },
  {
    "id": 1013,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Sustainable pace»?",
    "options": [
      "A pace the team can keep up indefinitely, without overtime as the norm (agile principle 8).",
      "A small waterfall inside every Sprint: analysis, then coding, then testing crammed into the last days; items end «done except testing».",
      "Written in February 2001 by seventeen practitioners, among them Schwaber and Sutherland.",
      "Sequential phases – requirements, design, build, test, operation – each finished before the next starts; feedback from users comes late."
    ],
    "correct": [
      0
    ],
    "explanation": "Sustainable pace: A pace the team can keep up indefinitely, without overtime as the norm (agile principle 8). Protects quality and people.",
    "section": "Refresher: Sustainable pace"
  },
  {
    "id": 1014,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Value»?",
    "options": [
      "The benefit a product creates for customers, users and the organisation.",
      "Following the rules of Scrum without its purpose: events held as rituals, artifacts kept for show, little inspection and adaptation.",
      "Twelve principles behind the manifesto, e.g. early and continuous delivery, welcoming change, frequent delivery, working software as the measure of progress, sustainable pace, technical excellence, simplicity, self-organising teams, …",
      "A Daily Scrum turned into a report to the Scrum Master or a manager instead of the Developers' planning event for the Sprint Goal."
    ],
    "correct": [
      0
    ],
    "explanation": "Value: The benefit a product creates for customers, users and the organisation. The Product Owner is accountable for maximising it; Evidence-Based Management measures it.",
    "section": "Refresher: Value"
  },
  {
    "id": 1015,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Minimum viable product (MVP)»?",
    "options": [
      "The smallest product with which a hypothesis about value can be tested with real users.",
      "A pace the team can keep up indefinitely, without overtime as the norm (agile principle 8).",
      "The product grows in usable pieces, each adding to what exists.",
      "Term from Dave West at Forrester (2011): Sprints in the middle, but analysis up front and testing and release at the end remain sequential phases."
    ],
    "correct": [
      0
    ],
    "explanation": "Minimum viable product (MVP): The smallest product with which a hypothesis about value can be tested with real users. Not a Scrum Guide term, but useful for ordering the Product Backlog.",
    "section": "Refresher: Minimum viable product (MVP)"
  },
  {
    "id": 1016,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Safe-to-fail experiment»?",
    "options": [
      "A small, inexpensive trial whose failure teaches something without causing serious damage.",
      "Requirements, design and plans become clear during the work rather than being fixed in advance; the Product Backlog and Sprint Backlog are emergent.",
      "Leadership that enables others instead of commanding them.",
      "The product grows in usable pieces, each adding to what exists."
    ],
    "correct": [
      0
    ],
    "explanation": "Safe-to-fail experiment: A small, inexpensive trial whose failure teaches something without causing serious damage. The Sprint limits the cost of a wrong turn to at most one Sprint.",
    "section": "Refresher: Safe-to-fail experiment"
  },
  {
    "id": 1017,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Leaders who serve»?",
    "options": [
      "A pace the team can keep up indefinitely, without overtime as the norm (agile principle 8).",
      "The smallest product with which a hypothesis about value can be tested with real users.",
      "Leadership that enables others instead of commanding them.",
      "A framework provides structure and leaves the practices open; a methodology prescribes them."
    ],
    "correct": [
      2
    ],
    "explanation": "Leaders who serve: Leadership that enables others instead of commanding them. The Scrum Master is a true leader who serves the Scrum Team and the organisation; earlier Guides said «servant leader».",
    "section": "Refresher: Leaders who serve"
  },
  {
    "id": 1018,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Framework versus methodology»?",
    "options": [
      "A framework provides structure and leaves the practices open; a methodology prescribes them.",
      "Term from Scrum.org trainers for teams that look like Scrum from the outside but deliver no valuable, usable Increment and get no real feedback.",
      "Scrum.org's name for bending a Scrum rule so that a problem no longer hurts: «We use Scrum, but (reason), so (workaround)».",
      "Empirical (adaptive): decide on the basis of what is observed and adjust."
    ],
    "correct": [
      0
    ],
    "explanation": "Framework versus methodology: A framework provides structure and leaves the practices open; a methodology prescribes them. Scrum is a deliberately incomplete framework.",
    "section": "Refresher: Framework versus methodology"
  },
  {
    "id": 1019,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Mechanical Scrum»?",
    "options": [
      "A pace the team can keep up indefinitely, without overtime as the norm (agile principle 8).",
      "Following the rules of Scrum without its purpose: events held as rituals, artifacts kept for show, little inspection and adaptation.",
      "Term from Scrum.org trainers for teams that look like Scrum from the outside but deliver no valuable, usable Increment and get no real feedback.",
      "A framework provides structure and leaves the practices open; a methodology prescribes them."
    ],
    "correct": [
      1
    ],
    "explanation": "Mechanical Scrum: Following the rules of Scrum without its purpose: events held as rituals, artifacts kept for show, little inspection and adaptation.",
    "section": "Refresher: Mechanical Scrum"
  },
  {
    "id": 1020,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Zombie Scrum»?",
    "options": [
      "Term from Dave West at Forrester (2011): Sprints in the middle, but analysis up front and testing and release at the end remain sequential phases.",
      "Martin Fowler's term (2009) for Scrum events without technical practices: the code base decays and every Sprint delivers less.",
      "The cycle from action to observed result to the next decision.",
      "Term from Scrum.org trainers for teams that look like Scrum from the outside but deliver no valuable, usable Increment and get no real feedback."
    ],
    "correct": [
      3
    ],
    "explanation": "Zombie Scrum: Term from Scrum.org trainers for teams that look like Scrum from the outside but deliver no valuable, usable Increment and get no real feedback.",
    "section": "Refresher: Zombie Scrum"
  },
  {
    "id": 1021,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «ScrumBut»?",
    "options": [
      "Work in repeated cycles in which the result is revised and improved each time.",
      "The product grows in usable pieces, each adding to what exists.",
      "Scrum.org's name for bending a Scrum rule so that a problem no longer hurts: «We use Scrum, but (reason), so (workaround)».",
      "Copying the visible rituals of agile work without understanding their purpose – after Feynman's «cargo cult science»"
    ],
    "correct": [
      2
    ],
    "explanation": "ScrumBut: Scrum.org's name for bending a Scrum rule so that a problem no longer hurts: «We use Scrum, but (reason), so (workaround)». The dysfunction stays – it is only made invisible.",
    "section": "Refresher: ScrumBut"
  },
  {
    "id": 1022,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Dark Scrum»?",
    "options": [
      "The cycle from action to observed result to the next decision.",
      "A person called Product Owner who may not decide, because the real decisions are made elsewhere.",
      "Work in repeated cycles in which the result is revised and improved each time.",
      "Ron Jeffries' term (2016) for Scrum used as an instrument of pressure: forecasts treated as promises, Sprint Goals imposed, overtime before every Sprint Review."
    ],
    "correct": [
      3
    ],
    "explanation": "Dark Scrum: Ron Jeffries' term (2016) for Scrum used as an instrument of pressure: forecasts treated as promises, Sprint Goals imposed, overtime before every Sprint Review.",
    "section": "Refresher: Dark Scrum"
  },
  {
    "id": 1023,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Flaccid Scrum»?",
    "options": [
      "Term from Dave West at Forrester (2011): Sprints in the middle, but analysis up front and testing and release at the end remain sequential phases.",
      "Martin Fowler's term (2009) for Scrum events without technical practices: the code base decays and every Sprint delivers less.",
      "Leadership that enables others instead of commanding them.",
      "The benefit a product creates for customers, users and the organisation."
    ],
    "correct": [
      1
    ],
    "explanation": "Flaccid Scrum: Martin Fowler's term (2009) for Scrum events without technical practices: the code base decays and every Sprint delivers less.",
    "section": "Refresher: Flaccid Scrum"
  },
  {
    "id": 1024,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Water-Scrum-Fall»?",
    "options": [
      "A pace the team can keep up indefinitely, without overtime as the norm (agile principle 8).",
      "Using velocity to compare teams or judge performance.",
      "Written in February 2001 by seventeen practitioners, among them Schwaber and Sutherland.",
      "Term from Dave West at Forrester (2011): Sprints in the middle, but analysis up front and testing and release at the end remain sequential phases."
    ],
    "correct": [
      3
    ],
    "explanation": "Water-Scrum-Fall: Term from Dave West at Forrester (2011): Sprints in the middle, but analysis up front and testing and release at the end remain sequential phases.",
    "section": "Refresher: Water-Scrum-Fall"
  },
  {
    "id": 1025,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Scrummerfall»?",
    "options": [
      "A small waterfall inside every Sprint: analysis, then coding, then testing crammed into the last days; items end «done except testing».",
      "A Sprint reserved for testing, fixing and stabilising – a sign that earlier Increments were not really Done.",
      "Sequential phases – requirements, design, build, test, operation – each finished before the next starts; feedback from users comes late.",
      "A Daily Scrum turned into a report to the Scrum Master or a manager instead of the Developers' planning event for the Sprint Goal."
    ],
    "correct": [
      0
    ],
    "explanation": "Scrummerfall: A small waterfall inside every Sprint: analysis, then coding, then testing crammed into the last days; items end «done except testing».",
    "section": "Refresher: Scrummerfall"
  },
  {
    "id": 1026,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Cargo-cult agile»?",
    "options": [
      "Written in February 2001 by seventeen practitioners, among them Schwaber and Sutherland.",
      "Using velocity to compare teams or judge performance.",
      "A Daily Scrum turned into a report to the Scrum Master or a manager instead of the Developers' planning event for the Sprint Goal.",
      "Copying the visible rituals of agile work without understanding their purpose – after Feynman's «cargo cult science»"
    ],
    "correct": [
      3
    ],
    "explanation": "Cargo-cult agile: Copying the visible rituals of agile work without understanding their purpose – after Feynman's «cargo cult science» (1974). Boards and stand-ups exist, but no decision ever changes.",
    "section": "Refresher: Cargo-cult agile"
  },
  {
    "id": 1027,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Feature factory»?",
    "options": [
      "Empirical (adaptive): decide on the basis of what is observed and adjust.",
      "John Cutler's term (2016) for an organisation that measures success by features shipped, not by the value they create.",
      "A person called Product Owner who may not decide, because the real decisions are made elsewhere.",
      "Copying the visible rituals of agile work without understanding their purpose – after Feynman's «cargo cult science»"
    ],
    "correct": [
      1
    ],
    "explanation": "Feature factory: John Cutler's term (2016) for an organisation that measures success by features shipped, not by the value they create.",
    "section": "Refresher: Feature factory"
  },
  {
    "id": 1028,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Hardening Sprint»?",
    "options": [
      "Principle that a decision is taken at the lowest level able to take it well; the higher level helps where the lower cannot, but does not take over.",
      "A pace the team can keep up indefinitely, without overtime as the norm (agile principle 8).",
      "Umbrella term for ways of working based on the values and principles of the … Manifesto (2001); not a method itself.",
      "A Sprint reserved for testing, fixing and stabilising – a sign that earlier Increments were not really Done."
    ],
    "correct": [
      3
    ],
    "explanation": "Hardening Sprint: A Sprint reserved for testing, fixing and stabilising – a sign that earlier Increments were not really Done. Scrum knows no special Sprint types.",
    "section": "Refresher: Hardening Sprint"
  },
  {
    "id": 1029,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Status-report Daily Scrum»?",
    "options": [
      "A small waterfall inside every Sprint: analysis, then coding, then testing crammed into the last days; items end «done except testing».",
      "Empirical (adaptive): decide on the basis of what is observed and adjust.",
      "A Daily Scrum turned into a report to the Scrum Master or a manager instead of the Developers' planning event for the Sprint Goal.",
      "Complicated: experts can work out the answer in advance."
    ],
    "correct": [
      2
    ],
    "explanation": "Status-report Daily Scrum: A Daily Scrum turned into a report to the Scrum Master or a manager instead of the Developers' planning event for the Sprint Goal.",
    "section": "Refresher: Status-report Daily Scrum"
  },
  {
    "id": 1030,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Velocity as a target»?",
    "options": [
      "A person called Product Owner who may not decide, because the real decisions are made elsewhere.",
      "Principle that a decision is taken at the lowest level able to take it well; the higher level helps where the lower cannot, but does not take over.",
      "Using velocity to compare teams or judge performance.",
      "A small waterfall inside every Sprint: analysis, then coding, then testing crammed into the last days; items end «done except testing»."
    ],
    "correct": [
      2
    ],
    "explanation": "Velocity as a target: Using velocity to compare teams or judge performance. By Goodhart's law it stops being a useful measure: estimates inflate and quality drops.",
    "section": "Refresher: Velocity as a target"
  },
  {
    "id": 1031,
    "area": "Agile Key Terms",
    "type": "single",
    "text": "Which statement best describes «Proxy Product Owner»?",
    "options": [
      "Complicated: experts can work out the answer in advance.",
      "The product grows in usable pieces, each adding to what exists.",
      "Twelve principles behind the manifesto, e.g. early and continuous delivery, welcoming change, frequent delivery, working software as the measure of progress, sustainable pace, technical excellence, simplicity, self-organising teams, …",
      "A person called Product Owner who may not decide, because the real decisions are made elsewhere."
    ],
    "correct": [
      3
    ],
    "explanation": "Proxy Product Owner: A person called Product Owner who may not decide, because the real decisions are made elsewhere. Scrum requires one accountable Product Owner whose decisions are respected.",
    "section": "Refresher: Proxy Product Owner"
  },
  {
    "id": 1032,
    "area": "Scrum Foundations",
    "type": "single",
    "text": "Which statement best describes «Scrum»?",
    "options": [
      "The team commits to achieving its goals and to supporting each other – not to finishing every selected item.",
      "Reduces waste and focuses on the essentials; the second foundation of Scrum.",
      "Work in which more is unknown than known and cause and effect become clear only afterwards – the domain Scrum is made for.",
      "A lightweight framework that helps people, teams and organisations generate value through adaptive solutions for complex problems."
    ],
    "correct": [
      3
    ],
    "explanation": "Scrum: A lightweight framework that helps people, teams and organisations generate value through adaptive solutions for complex problems. Deliberately incomplete: practices are added by the team.",
    "section": "Refresher: Scrum"
  },
  {
    "id": 1033,
    "area": "Scrum Foundations",
    "type": "single",
    "text": "Which statement best describes «Scrum Guide»?",
    "options": [
      "The team has the … to do the right thing and work on tough problems.",
      "Team members … each other as capable, independent people and are respected as such.",
      "The definition of Scrum by Ken Schwaber and Jeff Sutherland; current version November 2020, freely available under CC BY-SA 4.0.",
      "The team commits to achieving its goals and to supporting each other – not to finishing every selected item."
    ],
    "correct": [
      2
    ],
    "explanation": "Scrum Guide: The definition of Scrum by Ken Schwaber and Jeff Sutherland; current version November 2020, freely available under CC BY-SA 4.0.",
    "section": "Refresher: Scrum Guide"
  },
  {
    "id": 1034,
    "area": "Scrum Foundations",
    "type": "single",
    "text": "Which statement best describes «Complex problem»?",
    "options": [
      "Pillar of empiricism: if something deviates beyond acceptable limits, the process or product is adjusted as soon as possible.",
      "Work in which more is unknown than known and cause and effect become clear only afterwards – the domain Scrum is made for.",
      "Pillar of empiricism: artifacts and progress toward agreed goals are inspected frequently and diligently.",
      "Scrum Teams decide internally who does what, when and how (2020 Guide; earlier «self-organising»)."
    ],
    "correct": [
      1
    ],
    "explanation": "Complex problem: Work in which more is unknown than known and cause and effect become clear only afterwards – the domain Scrum is made for.",
    "section": "Refresher: Complex problem"
  },
  {
    "id": 1035,
    "area": "Scrum Foundations",
    "type": "single",
    "text": "Which statement best describes «Empiricism»?",
    "options": [
      "Knowledge comes from experience; decisions are based on what is observed.",
      "The definition of Scrum by Ken Schwaber and Jeff Sutherland; current version November 2020, freely available under CC BY-SA 4.0.",
      "Pillar of empiricism: artifacts and progress toward agreed goals are inspected frequently and diligently.",
      "The team and its stakeholders are open about the work and its challenges."
    ],
    "correct": [
      0
    ],
    "explanation": "Empiricism: Knowledge comes from experience; decisions are based on what is observed. One of the two foundations of Scrum.",
    "section": "Refresher: Empiricism"
  },
  {
    "id": 1036,
    "area": "Scrum Foundations",
    "type": "single",
    "text": "Which statement best describes «Lean thinking»?",
    "options": [
      "Reduces waste and focuses on the essentials; the second foundation of Scrum.",
      "The team has the … to do the right thing and work on tough problems.",
      "Work in which more is unknown than known and cause and effect become clear only afterwards – the domain Scrum is made for.",
      "The definition of Scrum by Ken Schwaber and Jeff Sutherland; current version November 2020, freely available under CC BY-SA 4.0."
    ],
    "correct": [
      0
    ],
    "explanation": "Lean thinking: Reduces waste and focuses on the essentials; the second foundation of Scrum.",
    "section": "Refresher: Lean thinking"
  },
  {
    "id": 1037,
    "area": "Scrum Foundations",
    "type": "single",
    "text": "Which statement best describes «Transparency»?",
    "options": [
      "Pillar of empiricism: the process and the work are visible to those doing it and those receiving it.",
      "Work in which more is unknown than known and cause and effect become clear only afterwards – the domain Scrum is made for.",
      "A lightweight framework that helps people, teams and organisations generate value through adaptive solutions for complex problems.",
      "Team members … each other as capable, independent people and are respected as such."
    ],
    "correct": [
      0
    ],
    "explanation": "Transparency: Pillar of empiricism: the process and the work are visible to those doing it and those receiving it.",
    "section": "Refresher: Transparency"
  },
  {
    "id": 1038,
    "area": "Scrum Foundations",
    "type": "single",
    "text": "Which statement best describes «Inspection»?",
    "options": [
      "Pillar of empiricism: artifacts and progress toward agreed goals are inspected frequently and diligently.",
      "Knowledge comes from experience; decisions are based on what is observed.",
      "Team members … each other as capable, independent people and are respected as such.",
      "The team's primary … is the work of the Sprint."
    ],
    "correct": [
      0
    ],
    "explanation": "Inspection: Pillar of empiricism: artifacts and progress toward agreed goals are inspected frequently and diligently.",
    "section": "Refresher: Inspection"
  },
  {
    "id": 1039,
    "area": "Scrum Foundations",
    "type": "single",
    "text": "Which statement best describes «Adaptation»?",
    "options": [
      "Pillar of empiricism: if something deviates beyond acceptable limits, the process or product is adjusted as soon as possible.",
      "Commitment, focus, openness, respect and courage; living them makes the pillars of empiricism work.",
      "The team's primary … is the work of the Sprint.",
      "A lightweight framework that helps people, teams and organisations generate value through adaptive solutions for complex problems."
    ],
    "correct": [
      0
    ],
    "explanation": "Adaptation: Pillar of empiricism: if something deviates beyond acceptable limits, the process or product is adjusted as soon as possible.",
    "section": "Refresher: Adaptation"
  },
  {
    "id": 1040,
    "area": "Scrum Foundations",
    "type": "single",
    "text": "Which statement best describes «Scrum Values»?",
    "options": [
      "Commitment, focus, openness, respect and courage; living them makes the pillars of empiricism work.",
      "Pillar of empiricism: if something deviates beyond acceptable limits, the process or product is adjusted as soon as possible.",
      "The team commits to achieving its goals and to supporting each other – not to finishing every selected item.",
      "The team's primary … is the work of the Sprint."
    ],
    "correct": [
      0
    ],
    "explanation": "Scrum Values: Commitment, focus, openness, respect and courage; living them makes the pillars of empiricism work.",
    "section": "Refresher: Scrum Values"
  },
  {
    "id": 1041,
    "area": "Scrum Foundations",
    "type": "single",
    "text": "Which statement best describes «Commitment (value)»?",
    "options": [
      "The team commits to achieving its goals and to supporting each other – not to finishing every selected item.",
      "Knowledge comes from experience; decisions are based on what is observed.",
      "Pillar of empiricism: the process and the work are visible to those doing it and those receiving it.",
      "Pillar of empiricism: artifacts and progress toward agreed goals are inspected frequently and diligently."
    ],
    "correct": [
      0
    ],
    "explanation": "Commitment (value): The team commits to achieving its goals and to supporting each other – not to finishing every selected item.",
    "section": "Refresher: Commitment (value)"
  },
  {
    "id": 1042,
    "area": "Scrum Foundations",
    "type": "single",
    "text": "Which statement best describes «Focus (value)»?",
    "options": [
      "Pillar of empiricism: the process and the work are visible to those doing it and those receiving it.",
      "Scrum Teams decide internally who does what, when and how (2020 Guide; earlier «self-organising»).",
      "Pillar of empiricism: artifacts and progress toward agreed goals are inspected frequently and diligently.",
      "The team's primary … is the work of the Sprint."
    ],
    "correct": [
      3
    ],
    "explanation": "Focus (value): The team's primary focus is the work of the Sprint.",
    "section": "Refresher: Focus (value)"
  },
  {
    "id": 1043,
    "area": "Scrum Foundations",
    "type": "single",
    "text": "Which statement best describes «Openness (value)»?",
    "options": [
      "The team's primary … is the work of the Sprint.",
      "The team and its stakeholders are open about the work and its challenges.",
      "A lightweight framework that helps people, teams and organisations generate value through adaptive solutions for complex problems.",
      "Work in which more is unknown than known and cause and effect become clear only afterwards – the domain Scrum is made for."
    ],
    "correct": [
      1
    ],
    "explanation": "Openness (value): The team and its stakeholders are open about the work and its challenges.",
    "section": "Refresher: Openness (value)"
  },
  {
    "id": 1044,
    "area": "Scrum Foundations",
    "type": "single",
    "text": "Which statement best describes «Respect (value)»?",
    "options": [
      "Commitment, focus, openness, respect and courage; living them makes the pillars of empiricism work.",
      "The team has the … to do the right thing and work on tough problems.",
      "Team members … each other as capable, independent people and are respected as such.",
      "Pillar of empiricism: artifacts and progress toward agreed goals are inspected frequently and diligently."
    ],
    "correct": [
      2
    ],
    "explanation": "Respect (value): Team members respect each other as capable, independent people and are respected as such.",
    "section": "Refresher: Respect (value)"
  },
  {
    "id": 1045,
    "area": "Scrum Foundations",
    "type": "single",
    "text": "Which statement best describes «Courage (value)»?",
    "options": [
      "The team has the … to do the right thing and work on tough problems.",
      "Knowledge comes from experience; decisions are based on what is observed.",
      "The team commits to achieving its goals and to supporting each other – not to finishing every selected item.",
      "Pillar of empiricism: if something deviates beyond acceptable limits, the process or product is adjusted as soon as possible."
    ],
    "correct": [
      0
    ],
    "explanation": "Courage (value): The team has the courage to do the right thing and work on tough problems.",
    "section": "Refresher: Courage (value)"
  },
  {
    "id": 1046,
    "area": "Scrum Foundations",
    "type": "single",
    "text": "Which statement best describes «Self-managing»?",
    "options": [
      "Reduces waste and focuses on the essentials; the second foundation of Scrum.",
      "Scrum Teams decide internally who does what, when and how (2020 Guide; earlier «self-organising»).",
      "The team and its stakeholders are open about the work and its challenges.",
      "Work in which more is unknown than known and cause and effect become clear only afterwards – the domain Scrum is made for."
    ],
    "correct": [
      1
    ],
    "explanation": "Self-managing: Scrum Teams decide internally who does what, when and how (2020 Guide; earlier «self-organising»).",
    "section": "Refresher: Self-managing"
  },
  {
    "id": 1047,
    "area": "The Scrum Team",
    "type": "single",
    "text": "Which statement best describes «Scrum Team»?",
    "options": [
      "Anything that blocks the team's progress and that it cannot resolve on its own; the Scrum Master causes its removal.",
      "A model of eight stances a Scrum Master switches between: servant leader, facilitator, coach, teacher, mentor, manager, impediment remover, change agent.",
      "Helping a group reach its goal by designing and guiding the conversation without deciding the content.",
      "One Scrum Master, one Product Owner and Developers; no sub-teams, no hierarchy; cross-functional, self-managing, typically 10 or fewer people."
    ],
    "correct": [
      3
    ],
    "explanation": "Scrum Team: One Scrum Master, one Product Owner and Developers; no sub-teams, no hierarchy; cross-functional, self-managing, typically 10 or fewer people.",
    "section": "Refresher: Scrum Team"
  },
  {
    "id": 1048,
    "area": "The Scrum Team",
    "type": "single",
    "text": "Which statement best describes «Accountability»?",
    "options": [
      "The team has all the skills necessary to create value each Sprint.",
      "Typically 10 or fewer people; a team that grows too large reorganises into several Scrum Teams on the same product.",
      "Everyone in the Scrum Team who creates any aspect of a usable Increment; accountable for the Sprint Backlog, the Definition of Done, daily adaptation and holding each other accountable.",
      "The 2020 Guide speaks of accountabilities (Developers, Product Owner, Scrum Master) instead of roles."
    ],
    "correct": [
      3
    ],
    "explanation": "Accountability: The 2020 Guide speaks of accountabilities (Developers, Product Owner, Scrum Master) instead of roles.",
    "section": "Refresher: Accountability"
  },
  {
    "id": 1049,
    "area": "The Scrum Team",
    "type": "single",
    "text": "Which statement best describes «Developers (accountability)»?",
    "options": [
      "The 2020 Guide speaks of accountabilities (Developers, Product Owner, Scrum Master) instead of roles.",
      "One Scrum Master, one Product Owner and Developers; no sub-teams, no hierarchy; cross-functional, self-managing, typically 10 or fewer people.",
      "Deep expertise in one area plus enough knowledge in neighbouring areas to help there.",
      "Everyone in the Scrum Team who creates any aspect of a usable Increment; accountable for the Sprint Backlog, the Definition of Done, daily adaptation and holding each other accountable."
    ],
    "correct": [
      3
    ],
    "explanation": "Developers (accountability): Everyone in the Scrum Team who creates any aspect of a usable Increment; accountable for the Sprint Backlog, the Definition of Done, daily adaptation and holding each other accountable.",
    "section": "Refresher: Developers (accountability)"
  },
  {
    "id": 1050,
    "area": "The Scrum Team",
    "type": "single",
    "text": "Which statement best describes «Product Owner (accountability)»?",
    "options": [
      "Helping a group reach its goal by designing and guiding the conversation without deciding the content.",
      "Helping people find their own answers through questions; differs from teaching (giving knowledge) and mentoring (sharing experience).",
      "Anything that blocks the team's progress and that it cannot resolve on its own; the Scrum Master causes its removal.",
      "Accountable for maximising the value of the product and for effective Product Backlog management; one person, not a committee."
    ],
    "correct": [
      3
    ],
    "explanation": "Product Owner (accountability): Accountable for maximising the value of the product and for effective Product Backlog management; one person, not a committee.",
    "section": "Refresher: Product Owner (accountability)"
  },
  {
    "id": 1051,
    "area": "The Scrum Team",
    "type": "single",
    "text": "Which statement best describes «Scrum Master (accountability)»?",
    "options": [
      "Anything that blocks the team's progress and that it cannot resolve on its own; the Scrum Master causes its removal.",
      "One Scrum Master, one Product Owner and Developers; no sub-teams, no hierarchy; cross-functional, self-managing, typically 10 or fewer people.",
      "The team has all the skills necessary to create value each Sprint.",
      "Accountable for establishing Scrum as defined in the Scrum Guide and for the Scrum Team's effectiveness; serves the team, the Product Owner and the organisation."
    ],
    "correct": [
      3
    ],
    "explanation": "Scrum Master (accountability): Accountable for establishing Scrum as defined in the Scrum Guide and for the Scrum Team's effectiveness; serves the team, the Product Owner and the organisation.",
    "section": "Refresher: Scrum Master (accountability)"
  },
  {
    "id": 1052,
    "area": "The Scrum Team",
    "type": "single",
    "text": "Which statement best describes «Cross-functional»?",
    "options": [
      "The team has all the skills necessary to create value each Sprint.",
      "The 2020 Guide speaks of accountabilities (Developers, Product Owner, Scrum Master) instead of roles.",
      "Everyone in the Scrum Team who creates any aspect of a usable Increment; accountable for the Sprint Backlog, the Definition of Done, daily adaptation and holding each other accountable.",
      "Deep expertise in one area plus enough knowledge in neighbouring areas to help there."
    ],
    "correct": [
      0
    ],
    "explanation": "Cross-functional: The team has all the skills necessary to create value each Sprint.",
    "section": "Refresher: Cross-functional"
  },
  {
    "id": 1053,
    "area": "The Scrum Team",
    "type": "single",
    "text": "Which statement best describes «Team size»?",
    "options": [
      "A model of eight stances a Scrum Master switches between: servant leader, facilitator, coach, teacher, mentor, manager, impediment remover, change agent.",
      "Typically 10 or fewer people; a team that grows too large reorganises into several Scrum Teams on the same product.",
      "Accountable for establishing Scrum as defined in the Scrum Guide and for the Scrum Team's effectiveness; serves the team, the Product Owner and the organisation.",
      "The 2020 Guide speaks of accountabilities (Developers, Product Owner, Scrum Master) instead of roles."
    ],
    "correct": [
      1
    ],
    "explanation": "Team size: Typically 10 or fewer people; a team that grows too large reorganises into several Scrum Teams on the same product.",
    "section": "Refresher: Team size"
  },
  {
    "id": 1054,
    "area": "The Scrum Team",
    "type": "single",
    "text": "Which statement best describes «Impediment»?",
    "options": [
      "Helping a group reach its goal by designing and guiding the conversation without deciding the content.",
      "Anything that blocks the team's progress and that it cannot resolve on its own; the Scrum Master causes its removal.",
      "The team has all the skills necessary to create value each Sprint.",
      "Deep expertise in one area plus enough knowledge in neighbouring areas to help there."
    ],
    "correct": [
      1
    ],
    "explanation": "Impediment: Anything that blocks the team's progress and that it cannot resolve on its own; the Scrum Master causes its removal.",
    "section": "Refresher: Impediment"
  },
  {
    "id": 1055,
    "area": "The Scrum Team",
    "type": "single",
    "text": "Which statement best describes «Facilitation»?",
    "options": [
      "Helping a group reach its goal by designing and guiding the conversation without deciding the content.",
      "Accountable for maximising the value of the product and for effective Product Backlog management; one person, not a committee.",
      "One Scrum Master, one Product Owner and Developers; no sub-teams, no hierarchy; cross-functional, self-managing, typically 10 or fewer people.",
      "Deep expertise in one area plus enough knowledge in neighbouring areas to help there."
    ],
    "correct": [
      0
    ],
    "explanation": "Facilitation: Helping a group reach its goal by designing and guiding the conversation without deciding the content.",
    "section": "Refresher: Facilitation"
  },
  {
    "id": 1056,
    "area": "The Scrum Team",
    "type": "single",
    "text": "Which statement best describes «Coaching»?",
    "options": [
      "Accountable for maximising the value of the product and for effective Product Backlog management; one person, not a committee.",
      "The 2020 Guide speaks of accountabilities (Developers, Product Owner, Scrum Master) instead of roles.",
      "A model of eight stances a Scrum Master switches between: servant leader, facilitator, coach, teacher, mentor, manager, impediment remover, change agent.",
      "Helping people find their own answers through questions; differs from teaching (giving knowledge) and mentoring (sharing experience)."
    ],
    "correct": [
      3
    ],
    "explanation": "Coaching: Helping people find their own answers through questions; differs from teaching (giving knowledge) and mentoring (sharing experience).",
    "section": "Refresher: Coaching"
  },
  {
    "id": 1057,
    "area": "The Scrum Team",
    "type": "single",
    "text": "Which statement best describes «Scrum Master stances»?",
    "options": [
      "A model of eight stances a Scrum Master switches between: servant leader, facilitator, coach, teacher, mentor, manager, impediment remover, change agent.",
      "The 2020 Guide speaks of accountabilities (Developers, Product Owner, Scrum Master) instead of roles.",
      "The team has all the skills necessary to create value each Sprint.",
      "Anything that blocks the team's progress and that it cannot resolve on its own; the Scrum Master causes its removal."
    ],
    "correct": [
      0
    ],
    "explanation": "Scrum Master stances: A model of eight stances a Scrum Master switches between: servant leader, facilitator, coach, teacher, mentor, manager, impediment remover, change agent.",
    "section": "Refresher: Scrum Master stances"
  },
  {
    "id": 1058,
    "area": "The Scrum Team",
    "type": "single",
    "text": "Which statement best describes «T-shaped skills»?",
    "options": [
      "Everyone in the Scrum Team who creates any aspect of a usable Increment; accountable for the Sprint Backlog, the Definition of Done, daily adaptation and holding each other accountable.",
      "The 2020 Guide speaks of accountabilities (Developers, Product Owner, Scrum Master) instead of roles.",
      "Helping a group reach its goal by designing and guiding the conversation without deciding the content.",
      "Deep expertise in one area plus enough knowledge in neighbouring areas to help there."
    ],
    "correct": [
      3
    ],
    "explanation": "T-shaped skills: Deep expertise in one area plus enough knowledge in neighbouring areas to help there.",
    "section": "Refresher: T-shaped skills"
  },
  {
    "id": 1059,
    "area": "Events",
    "type": "single",
    "text": "Which statement best describes «Sprint»?",
    "options": [
      "The single objective for the Sprint and the commitment of the Sprint Backlog; created in Sprint Planning, flexible in the exact work.",
      "15-minute event for the Developers to inspect progress toward the Sprint Goal and adapt the Sprint Backlog; same time and place every working day.",
      "Working session in which the Scrum Team and key stakeholders inspect the outcome of the Sprint and decide on adaptations; at most 4 hours for a one-month Sprint.",
      "Fixed-length event of one month or less that contains all other events; a new … starts immediately after the previous one."
    ],
    "correct": [
      3
    ],
    "explanation": "Sprint: Fixed-length event of one month or less that contains all other events; a new Sprint starts immediately after the previous one.",
    "section": "Refresher: Sprint"
  },
  {
    "id": 1060,
    "area": "Events",
    "type": "single",
    "text": "Which statement best describes «Timebox»?",
    "options": [
      "15-minute event for the Developers to inspect progress toward the Sprint Goal and adapt the Sprint Backlog; same time and place every working day.",
      "A Sprint may be cancelled if the Sprint Goal becomes obsolete; only the Product Owner has the authority.",
      "A maximum duration for an event; the Guide's timeboxes apply to a one-month Sprint and are usually shorter for shorter Sprints.",
      "Fixed-length event of one month or less that contains all other events; a new … starts immediately after the previous one."
    ],
    "correct": [
      2
    ],
    "explanation": "Timebox: A maximum duration for an event; the Guide's timeboxes apply to a one-month Sprint and are usually shorter for shorter Sprints.",
    "section": "Refresher: Timebox"
  },
  {
    "id": 1061,
    "area": "Events",
    "type": "single",
    "text": "Which statement best describes «Sprint cancellation»?",
    "options": [
      "A maximum duration for an event; the Guide's timeboxes apply to a one-month Sprint and are usually shorter for shorter Sprints.",
      "The single objective for the Sprint and the commitment of the Sprint Backlog; created in Sprint Planning, flexible in the exact work.",
      "A Sprint may be cancelled if the Sprint Goal becomes obsolete; only the Product Owner has the authority.",
      "15-minute event for the Developers to inspect progress toward the Sprint Goal and adapt the Sprint Backlog; same time and place every working day."
    ],
    "correct": [
      2
    ],
    "explanation": "Sprint cancellation: A Sprint may be cancelled if the Sprint Goal becomes obsolete; only the Product Owner has the authority.",
    "section": "Refresher: Sprint cancellation"
  },
  {
    "id": 1062,
    "area": "Events",
    "type": "single",
    "text": "Which statement best describes «Sprint Planning»?",
    "options": [
      "Plans ways to increase quality and effectiveness; concludes the Sprint; at most 3 hours for a one-month Sprint.",
      "Fixed-length event of one month or less that contains all other events; a new … starts immediately after the previous one.",
      "A Sprint may be cancelled if the Sprint Goal becomes obsolete; only the Product Owner has the authority.",
      "Starts the Sprint; answers why the Sprint is valuable, what can be Done and how; at most 8 hours for a one-month Sprint."
    ],
    "correct": [
      3
    ],
    "explanation": "Sprint Planning: Starts the Sprint; answers why the Sprint is valuable, what can be Done and how; at most 8 hours for a one-month Sprint.",
    "section": "Refresher: Sprint Planning"
  },
  {
    "id": 1063,
    "area": "Events",
    "type": "single",
    "text": "Which statement best describes «Daily Scrum»?",
    "options": [
      "A Sprint may be cancelled if the Sprint Goal becomes obsolete; only the Product Owner has the authority.",
      "The single objective for the Sprint and the commitment of the Sprint Backlog; created in Sprint Planning, flexible in the exact work.",
      "Ongoing activity of breaking down and adding detail to Product Backlog items; the Developers size the items.",
      "15-minute event for the Developers to inspect progress toward the Sprint Goal and adapt the Sprint Backlog; same time and place every working day."
    ],
    "correct": [
      3
    ],
    "explanation": "Daily Scrum: 15-minute event for the Developers to inspect progress toward the Sprint Goal and adapt the Sprint Backlog; same time and place every working day.",
    "section": "Refresher: Daily Scrum"
  },
  {
    "id": 1064,
    "area": "Events",
    "type": "single",
    "text": "Which statement best describes «Sprint Review»?",
    "options": [
      "Plans ways to increase quality and effectiveness; concludes the Sprint; at most 3 hours for a one-month Sprint.",
      "The single objective for the Sprint and the commitment of the Sprint Backlog; created in Sprint Planning, flexible in the exact work.",
      "Working session in which the Scrum Team and key stakeholders inspect the outcome of the Sprint and decide on adaptations; at most 4 hours for a one-month Sprint.",
      "Starts the Sprint; answers why the Sprint is valuable, what can be Done and how; at most 8 hours for a one-month Sprint."
    ],
    "correct": [
      2
    ],
    "explanation": "Sprint Review: Working session in which the Scrum Team and key stakeholders inspect the outcome of the Sprint and decide on adaptations; at most 4 hours for a one-month Sprint.",
    "section": "Refresher: Sprint Review"
  },
  {
    "id": 1065,
    "area": "Events",
    "type": "single",
    "text": "Which statement best describes «Sprint Retrospective»?",
    "options": [
      "Plans ways to increase quality and effectiveness; concludes the Sprint; at most 3 hours for a one-month Sprint.",
      "Working session in which the Scrum Team and key stakeholders inspect the outcome of the Sprint and decide on adaptations; at most 4 hours for a one-month Sprint.",
      "Ongoing activity of breaking down and adding detail to Product Backlog items; the Developers size the items.",
      "A Sprint may be cancelled if the Sprint Goal becomes obsolete; only the Product Owner has the authority."
    ],
    "correct": [
      0
    ],
    "explanation": "Sprint Retrospective: Plans ways to increase quality and effectiveness; concludes the Sprint; at most 3 hours for a one-month Sprint.",
    "section": "Refresher: Sprint Retrospective"
  },
  {
    "id": 1066,
    "area": "Events",
    "type": "single",
    "text": "Which statement best describes «Product Backlog refinement»?",
    "options": [
      "Fixed-length event of one month or less that contains all other events; a new … starts immediately after the previous one.",
      "Ongoing activity of breaking down and adding detail to Product Backlog items; the Developers size the items.",
      "Plans ways to increase quality and effectiveness; concludes the Sprint; at most 3 hours for a one-month Sprint.",
      "15-minute event for the Developers to inspect progress toward the Sprint Goal and adapt the Sprint Backlog; same time and place every working day."
    ],
    "correct": [
      1
    ],
    "explanation": "Product Backlog refinement: Ongoing activity of breaking down and adding detail to Product Backlog items; the Developers size the items.",
    "section": "Refresher: Product Backlog refinement"
  },
  {
    "id": 1067,
    "area": "Events",
    "type": "single",
    "text": "Which statement best describes «Sprint Goal»?",
    "options": [
      "A Sprint may be cancelled if the Sprint Goal becomes obsolete; only the Product Owner has the authority.",
      "Starts the Sprint; answers why the Sprint is valuable, what can be Done and how; at most 8 hours for a one-month Sprint.",
      "The single objective for the Sprint and the commitment of the Sprint Backlog; created in Sprint Planning, flexible in the exact work.",
      "Plans ways to increase quality and effectiveness; concludes the Sprint; at most 3 hours for a one-month Sprint."
    ],
    "correct": [
      2
    ],
    "explanation": "Sprint Goal: The single objective for the Sprint and the commitment of the Sprint Backlog; created in Sprint Planning, flexible in the exact work.",
    "section": "Refresher: Sprint Goal"
  },
  {
    "id": 1068,
    "area": "Artifacts and Commitments",
    "type": "single",
    "text": "Which statement best describes «Product Backlog»?",
    "options": [
      "An emergent, ordered list of what is needed to improve the product; the single source of work for the Scrum Team.",
      "The future cost of shortcuts; slows change and reduces transparency.",
      "The Product Owner orders the Product Backlog – one item first, one second – based on value, risk, dependencies and learning.",
      "Work that does not meet the Definition of Done; it cannot be released or presented and returns to the Product Backlog."
    ],
    "correct": [
      0
    ],
    "explanation": "Product Backlog: An emergent, ordered list of what is needed to improve the product; the single source of work for the Scrum Team.",
    "section": "Refresher: Product Backlog"
  },
  {
    "id": 1069,
    "area": "Artifacts and Commitments",
    "type": "single",
    "text": "Which statement best describes «Product Goal»?",
    "options": [
      "The future cost of shortcuts; slows change and reduces transparency.",
      "Commitment of the Increment: a formal description of the quality the Increment must meet; work that does not meet it is not part of the Increment.",
      "Commitment of the Product Backlog: a future state of the product; fulfilled or abandoned before the next one is taken on.",
      "A concrete stepping stone toward the Product Goal; additive, thoroughly verified, usable; several may be created per Sprint."
    ],
    "correct": [
      2
    ],
    "explanation": "Product Goal: Commitment of the Product Backlog: a future state of the product; fulfilled or abandoned before the next one is taken on.",
    "section": "Refresher: Product Goal"
  },
  {
    "id": 1070,
    "area": "Artifacts and Commitments",
    "type": "single",
    "text": "Which statement best describes «Product Backlog item»?",
    "options": [
      "A concrete stepping stone toward the Product Goal; additive, thoroughly verified, usable; several may be created per Sprint.",
      "Sprint Goal (why) + selected Product Backlog items (what) + actionable plan (how); by and for the Developers, updated throughout the Sprint.",
      "The Product Owner orders the Product Backlog – one item first, one second – based on value, risk, dependencies and learning.",
      "An entry of the Product Backlog; Scrum prescribes no format; common attributes are description, order and size."
    ],
    "correct": [
      3
    ],
    "explanation": "Product Backlog item: An entry of the Product Backlog; Scrum prescribes no format; common attributes are description, order and size.",
    "section": "Refresher: Product Backlog item"
  },
  {
    "id": 1071,
    "area": "Artifacts and Commitments",
    "type": "single",
    "text": "Which statement best describes «Ordering»?",
    "options": [
      "The Product Owner orders the Product Backlog – one item first, one second – based on value, risk, dependencies and learning.",
      "The future cost of shortcuts; slows change and reduces transparency.",
      "An emergent, ordered list of what is needed to improve the product; the single source of work for the Scrum Team.",
      "Items that can be Done within one Sprint are deemed ready for Sprint Planning; a «Definition of Ready» is a team practice, not part of Scrum."
    ],
    "correct": [
      0
    ],
    "explanation": "Ordering: The Product Owner orders the Product Backlog – one item first, one second – based on value, risk, dependencies and learning.",
    "section": "Refresher: Ordering"
  },
  {
    "id": 1072,
    "area": "Artifacts and Commitments",
    "type": "single",
    "text": "Which statement best describes «Sprint Backlog»?",
    "options": [
      "Commitment of the Increment: a formal description of the quality the Increment must meet; work that does not meet it is not part of the Increment.",
      "Work that does not meet the Definition of Done; it cannot be released or presented and returns to the Product Backlog.",
      "Sprint Goal (why) + selected Product Backlog items (what) + actionable plan (how); by and for the Developers, updated throughout the Sprint.",
      "The Product Owner orders the Product Backlog – one item first, one second – based on value, risk, dependencies and learning."
    ],
    "correct": [
      2
    ],
    "explanation": "Sprint Backlog: Sprint Goal (why) + selected Product Backlog items (what) + actionable plan (how); by and for the Developers, updated throughout the Sprint.",
    "section": "Refresher: Sprint Backlog"
  },
  {
    "id": 1073,
    "area": "Artifacts and Commitments",
    "type": "single",
    "text": "Which statement best describes «Increment»?",
    "options": [
      "A concrete stepping stone toward the Product Goal; additive, thoroughly verified, usable; several may be created per Sprint.",
      "Commitment of the Increment: a formal description of the quality the Increment must meet; work that does not meet it is not part of the Increment.",
      "The future cost of shortcuts; slows change and reduces transparency.",
      "An emergent, ordered list of what is needed to improve the product; the single source of work for the Scrum Team."
    ],
    "correct": [
      0
    ],
    "explanation": "Increment: A concrete stepping stone toward the Product Goal; additive, thoroughly verified, usable; several may be created per Sprint.",
    "section": "Refresher: Increment"
  },
  {
    "id": 1074,
    "area": "Artifacts and Commitments",
    "type": "single",
    "text": "Which statement best describes «Definition of Done»?",
    "options": [
      "Commitment of the Increment: a formal description of the quality the Increment must meet; work that does not meet it is not part of the Increment.",
      "The Product Owner orders the Product Backlog – one item first, one second – based on value, risk, dependencies and learning.",
      "An emergent, ordered list of what is needed to improve the product; the single source of work for the Scrum Team.",
      "An entry of the Product Backlog; Scrum prescribes no format; common attributes are description, order and size."
    ],
    "correct": [
      0
    ],
    "explanation": "Definition of Done: Commitment of the Increment: a formal description of the quality the Increment must meet; work that does not meet it is not part of the Increment.",
    "section": "Refresher: Definition of Done"
  },
  {
    "id": 1075,
    "area": "Artifacts and Commitments",
    "type": "single",
    "text": "Which statement best describes «Undone work»?",
    "options": [
      "A concrete stepping stone toward the Product Goal; additive, thoroughly verified, usable; several may be created per Sprint.",
      "Work that does not meet the Definition of Done; it cannot be released or presented and returns to the Product Backlog.",
      "Commitment of the Product Backlog: a future state of the product; fulfilled or abandoned before the next one is taken on.",
      "An emergent, ordered list of what is needed to improve the product; the single source of work for the Scrum Team."
    ],
    "correct": [
      1
    ],
    "explanation": "Undone work: Work that does not meet the Definition of Done; it cannot be released or presented and returns to the Product Backlog.",
    "section": "Refresher: Undone work"
  },
  {
    "id": 1076,
    "area": "Artifacts and Commitments",
    "type": "single",
    "text": "Which statement best describes «Ready for selection»?",
    "options": [
      "Items that can be Done within one Sprint are deemed ready for Sprint Planning; a «Definition of Ready» is a team practice, not part of Scrum.",
      "A concrete stepping stone toward the Product Goal; additive, thoroughly verified, usable; several may be created per Sprint.",
      "Commitment of the Product Backlog: a future state of the product; fulfilled or abandoned before the next one is taken on.",
      "The future cost of shortcuts; slows change and reduces transparency."
    ],
    "correct": [
      0
    ],
    "explanation": "Ready for selection: Items that can be Done within one Sprint are deemed ready for Sprint Planning; a «Definition of Ready» is a team practice, not part of Scrum.",
    "section": "Refresher: Ready for selection"
  },
  {
    "id": 1077,
    "area": "Artifacts and Commitments",
    "type": "single",
    "text": "Which statement best describes «Technical debt»?",
    "options": [
      "An emergent, ordered list of what is needed to improve the product; the single source of work for the Scrum Team.",
      "Commitment of the Increment: a formal description of the quality the Increment must meet; work that does not meet it is not part of the Increment.",
      "An entry of the Product Backlog; Scrum prescribes no format; common attributes are description, order and size.",
      "The future cost of shortcuts; slows change and reduces transparency."
    ],
    "correct": [
      3
    ],
    "explanation": "Technical debt: The future cost of shortcuts; slows change and reduces transparency.",
    "section": "Refresher: Technical debt"
  },
  {
    "id": 1078,
    "area": "Products with Agility",
    "type": "single",
    "text": "Which statement best describes «Product»?",
    "options": [
      "Current Value, Unrealized Value, Time-to-Market and Ability to Innovate.",
      "Scrum.org framework for 3–9 Scrum Teams on one product, with a … Integration Team; part of the SPS certification.",
      "Making an Increment available to users; possible any time the Product Owner decides; the Sprint Review is not a gate.",
      "A vehicle to deliver value with a clear boundary, known stakeholders and well-defined users or customers."
    ],
    "correct": [
      3
    ],
    "explanation": "Product: A vehicle to deliver value with a clear boundary, known stakeholders and well-defined users or customers.",
    "section": "Refresher: Product"
  },
  {
    "id": 1079,
    "area": "Products with Agility",
    "type": "single",
    "text": "Which statement best describes «Outcome versus output»?",
    "options": [
      "An expectation based on what has already happened; in complex work never a promise.",
      "A vehicle to deliver value with a clear boundary, known stakeholders and well-defined users or customers.",
      "Output is what the team produces; outcome is the change it causes for users and the business.",
      "Optional charts of remaining or completed work over time; useful, but they do not replace empiricism."
    ],
    "correct": [
      2
    ],
    "explanation": "Outcome versus output: Output is what the team produces; outcome is the change it causes for users and the business.",
    "section": "Refresher: Outcome versus output"
  },
  {
    "id": 1080,
    "area": "Products with Agility",
    "type": "single",
    "text": "Which statement best describes «Evidence-Based Management (EBM)»?",
    "options": [
      "A vehicle to deliver value with a clear boundary, known stakeholders and well-defined users or customers.",
      "Scrum.org framework to measure and improve value with four Key Value Areas.",
      "Making an Increment available to users; possible any time the Product Owner decides; the Sprint Review is not a gate.",
      "Optional practice: amount of work Done per Sprint; never a productivity measure, never comparable between teams."
    ],
    "correct": [
      1
    ],
    "explanation": "Evidence-Based Management (EBM): Scrum.org framework to measure and improve value with four Key Value Areas.",
    "section": "Refresher: Evidence-Based Management (EBM)"
  },
  {
    "id": 1081,
    "area": "Products with Agility",
    "type": "single",
    "text": "Which statement best describes «Key Value Areas»?",
    "options": [
      "Scrum.org framework for 3–9 Scrum Teams on one product, with a … Integration Team; part of the SPS certification.",
      "Anyone with an interest in the product: users, customers, management, support, compliance.",
      "Current Value, Unrealized Value, Time-to-Market and Ability to Innovate.",
      "Optional charts of remaining or completed work over time; useful, but they do not replace empiricism."
    ],
    "correct": [
      2
    ],
    "explanation": "Key Value Areas: Current Value, Unrealized Value, Time-to-Market and Ability to Innovate.",
    "section": "Refresher: Key Value Areas"
  },
  {
    "id": 1082,
    "area": "Products with Agility",
    "type": "single",
    "text": "Which statement best describes «Stakeholder»?",
    "options": [
      "Output is what the team produces; outcome is the change it causes for users and the business.",
      "Anyone with an interest in the product: users, customers, management, support, compliance.",
      "Scrum.org framework for 3–9 Scrum Teams on one product, with a … Integration Team; part of the SPS certification.",
      "An expectation based on what has already happened; in complex work never a promise."
    ],
    "correct": [
      1
    ],
    "explanation": "Stakeholder: Anyone with an interest in the product: users, customers, management, support, compliance.",
    "section": "Refresher: Stakeholder"
  },
  {
    "id": 1083,
    "area": "Products with Agility",
    "type": "single",
    "text": "Which statement best describes «Forecast»?",
    "options": [
      "Output is what the team produces; outcome is the change it causes for users and the business.",
      "Current Value, Unrealized Value, Time-to-Market and Ability to Innovate.",
      "A vehicle to deliver value with a clear boundary, known stakeholders and well-defined users or customers.",
      "An expectation based on what has already happened; in complex work never a promise."
    ],
    "correct": [
      3
    ],
    "explanation": "Forecast: An expectation based on what has already happened; in complex work never a promise.",
    "section": "Refresher: Forecast"
  },
  {
    "id": 1084,
    "area": "Products with Agility",
    "type": "single",
    "text": "Which statement best describes «Burn-down and burn-up chart»?",
    "options": [
      "Optional charts of remaining or completed work over time; useful, but they do not replace empiricism.",
      "Optional practice: amount of work Done per Sprint; never a productivity measure, never comparable between teams.",
      "Output is what the team produces; outcome is the change it causes for users and the business.",
      "Current Value, Unrealized Value, Time-to-Market and Ability to Innovate."
    ],
    "correct": [
      0
    ],
    "explanation": "Burn-down and burn-up chart: Optional charts of remaining or completed work over time; useful, but they do not replace empiricism.",
    "section": "Refresher: Burn-down and burn-up chart"
  },
  {
    "id": 1085,
    "area": "Products with Agility",
    "type": "single",
    "text": "Which statement best describes «Velocity»?",
    "options": [
      "Making an Increment available to users; possible any time the Product Owner decides; the Sprint Review is not a gate.",
      "Optional practice: amount of work Done per Sprint; never a productivity measure, never comparable between teams.",
      "Anyone with an interest in the product: users, customers, management, support, compliance.",
      "A vehicle to deliver value with a clear boundary, known stakeholders and well-defined users or customers."
    ],
    "correct": [
      1
    ],
    "explanation": "Velocity: Optional practice: amount of work Done per Sprint; never a productivity measure, never comparable between teams.",
    "section": "Refresher: Velocity"
  },
  {
    "id": 1086,
    "area": "Products with Agility",
    "type": "single",
    "text": "Which statement best describes «Release»?",
    "options": [
      "Optional practice: amount of work Done per Sprint; never a productivity measure, never comparable between teams.",
      "Scrum.org framework for 3–9 Scrum Teams on one product, with a … Integration Team; part of the SPS certification.",
      "Optional charts of remaining or completed work over time; useful, but they do not replace empiricism.",
      "Making an Increment available to users; possible any time the Product Owner decides; the Sprint Review is not a gate."
    ],
    "correct": [
      3
    ],
    "explanation": "Release: Making an Increment available to users; possible any time the Product Owner decides; the Sprint Review is not a gate.",
    "section": "Refresher: Release"
  },
  {
    "id": 1087,
    "area": "Products with Agility",
    "type": "single",
    "text": "Which statement best describes «Nexus»?",
    "options": [
      "Making an Increment available to users; possible any time the Product Owner decides; the Sprint Review is not a gate.",
      "Optional practice: amount of work Done per Sprint; never a productivity measure, never comparable between teams.",
      "Scrum.org framework for 3–9 Scrum Teams on one product, with a … Integration Team; part of the SPS certification.",
      "Scrum.org framework to measure and improve value with four Key Value Areas."
    ],
    "correct": [
      2
    ],
    "explanation": "Nexus: Scrum.org framework for 3–9 Scrum Teams on one product, with a Nexus Integration Team; part of the SPS certification.",
    "section": "Refresher: Nexus"
  },
  {
    "id": 1088,
    "area": "Kanban and Flow",
    "type": "single",
    "text": "Which statement best describes «Cumulative flow diagram (CFD)»?",
    "options": [
      "Complicated: experts can work out the answer in advance.",
      "A framework provides structure and leaves the practices open; a methodology prescribes them.",
      "Stacked bands of items per state over time; shows WIP, approximate cycle time, throughput and bottlenecks.",
      "Forecast that simulates many futures from throughput history and reports probabilities."
    ],
    "correct": [
      2
    ],
    "explanation": "Cumulative flow diagram (CFD): Stacked bands of items per state over time; shows WIP, approximate cycle time, throughput and bottlenecks.",
    "section": "Refresher: Cumulative flow diagram (CFD)"
  },
  {
    "id": 1089,
    "area": "Kanban and Flow",
    "type": "single",
    "text": "Which statement best describes «Monte Carlo simulation»?",
    "options": [
      "An expectation based on what has already happened; in complex work never a promise.",
      "Work that does not meet the Definition of Done; it cannot be released or presented and returns to the Product Backlog.",
      "Forecast that simulates many futures from throughput history and reports probabilities.",
      "Stacked bands of items per state over time; shows WIP, approximate cycle time, throughput and bottlenecks."
    ],
    "correct": [
      2
    ],
    "explanation": "Monte Carlo simulation: Forecast that simulates many futures from throughput history and reports probabilities.",
    "section": "Refresher: Monte Carlo simulation"
  }
];
