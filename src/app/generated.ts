import { Question } from './question.model';

/** Term questions generated from the refresher of the book series – do not edit by hand. */
export const GENERATED: readonly Question[] = [
  {
    "id": 1001,
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «Agile»?",
    "options": [
      "A regular, predictable rhythm of work and events; in Scrum created by Sprints of consistent length.",
      "The product grows in usable pieces, each adding to what exists.",
      "Leadership that enables others instead of commanding them.",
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
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «Manifesto for Agile Software Development»?",
    "options": [
      "Term from Scrum.org trainers for teams that look like Scrum from the outside but deliver no valuable, usable Increment and get no real feedback.",
      "Written in February 2001 by seventeen practitioners, among them Schwaber and Sutherland.",
      "A pace the team can keep up indefinitely, without overtime as the norm (agile principle 8).",
      "Scrum.org's name for bending a Scrum rule so that a problem no longer hurts: «We use Scrum, but (reason), so (workaround)»."
    ],
    "correct": [
      1
    ],
    "explanation": "Manifesto for Agile Software Development: Written in February 2001 by seventeen practitioners, among them Schwaber and Sutherland. Four value pairs: individuals and interactions over processes and tools, working software over comprehensive documentation, customer collaboration over contract negotiation, responding to change over following a plan.",
    "section": "Refresher: Manifesto for Agile Software Development"
  },
  {
    "id": 1003,
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «Agile principles»?",
    "options": [
      "Twelve principles behind the manifesto, e.g. early and continuous delivery, welcoming change, frequent delivery, working software as the measure of progress, sustainable pace, technical excellence, simplicity, self-organising teams, …",
      "The cycle from action to observed result to the next decision.",
      "A small waterfall inside every Sprint: analysis, then coding, then testing crammed into the last days; items end «done except testing».",
      "Martin Fowler's term (2009) for Scrum events without technical practices: the code base decays and every Sprint delivers less."
    ],
    "correct": [
      0
    ],
    "explanation": "Agile principles: Twelve principles behind the manifesto, e.g. early and continuous delivery, welcoming change, frequent delivery, working software as the measure of progress, sustainable pace, technical excellence, simplicity, self-organising teams, regular reflection.",
    "section": "Refresher: Agile principles"
  },
  {
    "id": 1004,
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «Iterative»?",
    "options": [
      "Copying the visible rituals of agile work without understanding their purpose – after Feynman's «cargo cult science»",
      "Work in repeated cycles in which the result is revised and improved each time.",
      "A person called Product Owner who may not decide, because the real decisions are made elsewhere.",
      "Martin Fowler's term (2009) for Scrum events without technical practices: the code base decays and every Sprint delivers less."
    ],
    "correct": [
      1
    ],
    "explanation": "Iterative: Work in repeated cycles in which the result is revised and improved each time. Answers «how do we learn and improve?». Alone, it risks endless polishing without finishing anything usable.",
    "section": "Refresher: Iterative"
  },
  {
    "id": 1005,
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «Incremental»?",
    "options": [
      "The product grows in usable pieces, each adding to what exists.",
      "A small, inexpensive trial whose failure teaches something without causing serious damage.",
      "A small waterfall inside every Sprint: analysis, then coding, then testing crammed into the last days; items end «done except testing».",
      "Martin Fowler's term (2009) for Scrum events without technical practices: the code base decays and every Sprint delivers less."
    ],
    "correct": [
      0
    ],
    "explanation": "Incremental: The product grows in usable pieces, each adding to what exists. Answers «how do we deliver value early?». Scrum is iterative and incremental at once: every Sprint is an iteration and produces at least one Increment, to optimise predictability and control risk.",
    "section": "Refresher: Incremental"
  },
  {
    "id": 1006,
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «Subsidiarity»?",
    "options": [
      "Principle that a decision is taken at the lowest level able to take it well; the higher level helps where the lower cannot, but does not take over.",
      "Copying the visible rituals of agile work without understanding their purpose – after Feynman's «cargo cult science»",
      "Written in February 2001 by seventeen practitioners, among them Schwaber and Sutherland.",
      "Empirical (adaptive): decide on the basis of what is observed and adjust."
    ],
    "correct": [
      0
    ],
    "explanation": "Subsidiarity: Principle that a decision is taken at the lowest level able to take it well; the higher level helps where the lower cannot, but does not take over. From Catholic social teaching (1931), practised in Swiss federalism. Not a Scrum Guide term, but it describes self-management: Developers decide the «how», the Product Owner the «what» and order, the organisation removes what the team cannot.",
    "section": "Refresher: Subsidiarity"
  },
  {
    "id": 1007,
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «Empirical versus predictive»?",
    "options": [
      "A pace the team can keep up indefinitely, without overtime as the norm (agile principle 8).",
      "Following the rules of Scrum without its purpose: events held as rituals, artifacts kept for show, little inspection and adaptation.",
      "Empirical (adaptive): decide on the basis of what is observed and adjust.",
      "Sequential phases – requirements, design, build, test, operation – each finished before the next starts; feedback from users comes late."
    ],
    "correct": [
      2
    ],
    "explanation": "Empirical versus predictive: Empirical (adaptive): decide on the basis of what is observed and adjust. Predictive (plan-driven): plan everything up front and follow the plan – suitable for well-known work.",
    "section": "Refresher: Empirical versus predictive"
  },
  {
    "id": 1008,
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «Waterfall»?",
    "options": [
      "Sequential phases – requirements, design, build, test, operation – each finished before the next starts; feedback from users comes late.",
      "A Sprint reserved for testing, fixing and stabilising – a sign that earlier Increments were not really Done.",
      "Ron Jeffries' term (2016) for Scrum used as an instrument of pressure: forecasts treated as promises, Sprint Goals imposed, overtime before every Sprint Review.",
      "Requirements, design and plans become clear during the work rather than being fixed in advance; the Product Backlog and Sprint Backlog are emergent."
    ],
    "correct": [
      0
    ],
    "explanation": "Waterfall: Sequential phases – requirements, design, build, test, operation – each finished before the next starts; feedback from users comes late.",
    "section": "Refresher: Waterfall"
  },
  {
    "id": 1009,
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «Complicated versus complex»?",
    "options": [
      "Umbrella term for ways of working based on the values and principles of the … Manifesto (2001); not a method itself.",
      "A pace the team can keep up indefinitely, without overtime as the norm (agile principle 8).",
      "The smallest product with which a hypothesis about value can be tested with real users.",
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
    "area": "Events",
    "type": "single",
    "text": "Which statement best describes «Cadence»?",
    "options": [
      "The benefit a product creates for customers, users and the organisation.",
      "Empirical (adaptive): decide on the basis of what is observed and adjust.",
      "Sequential phases – requirements, design, build, test, operation – each finished before the next starts; feedback from users comes late.",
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
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «Emergence»?",
    "options": [
      "Principle that a decision is taken at the lowest level able to take it well; the higher level helps where the lower cannot, but does not take over.",
      "Twelve principles behind the manifesto, e.g. early and continuous delivery, welcoming change, frequent delivery, working software as the measure of progress, sustainable pace, technical excellence, simplicity, self-organising teams, …",
      "Requirements, design and plans become clear during the work rather than being fixed in advance; the Product Backlog and Sprint Backlog are emergent.",
      "Sequential phases – requirements, design, build, test, operation – each finished before the next starts; feedback from users comes late."
    ],
    "correct": [
      2
    ],
    "explanation": "Emergence: Requirements, design and plans become clear during the work rather than being fixed in advance; the Product Backlog and Sprint Backlog are emergent.",
    "section": "Refresher: Emergence"
  },
  {
    "id": 1012,
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «Feedback loop»?",
    "options": [
      "Term from Dave West at Forrester (2011): Sprints in the middle, but analysis up front and testing and release at the end remain sequential phases.",
      "Empirical (adaptive): decide on the basis of what is observed and adjust.",
      "Sequential phases – requirements, design, build, test, operation – each finished before the next starts; feedback from users comes late.",
      "The cycle from action to observed result to the next decision."
    ],
    "correct": [
      3
    ],
    "explanation": "Feedback loop: The cycle from action to observed result to the next decision. Shorter loops mean faster learning: Daily Scrum (one day), Sprint (at most one month), release (market).",
    "section": "Refresher: Feedback loop"
  },
  {
    "id": 1013,
    "area": "Self-Managing Teams",
    "type": "single",
    "text": "Which statement best describes «Sustainable pace»?",
    "options": [
      "A Sprint reserved for testing, fixing and stabilising – a sign that earlier Increments were not really Done.",
      "A pace the team can keep up indefinitely, without overtime as the norm (agile principle 8).",
      "Requirements, design and plans become clear during the work rather than being fixed in advance; the Product Backlog and Sprint Backlog are emergent.",
      "A Daily Scrum turned into a report to the Scrum Master or a manager instead of the Developers' planning event for the Sprint Goal."
    ],
    "correct": [
      1
    ],
    "explanation": "Sustainable pace: A pace the team can keep up indefinitely, without overtime as the norm (agile principle 8). Protects quality and people.",
    "section": "Refresher: Sustainable pace"
  },
  {
    "id": 1014,
    "area": "Product Value",
    "type": "single",
    "text": "Which statement best describes «Value»?",
    "options": [
      "The product grows in usable pieces, each adding to what exists.",
      "Ron Jeffries' term (2016) for Scrum used as an instrument of pressure: forecasts treated as promises, Sprint Goals imposed, overtime before every Sprint Review.",
      "The benefit a product creates for customers, users and the organisation.",
      "Term from Scrum.org trainers for teams that look like Scrum from the outside but deliver no valuable, usable Increment and get no real feedback."
    ],
    "correct": [
      2
    ],
    "explanation": "Value: The benefit a product creates for customers, users and the organisation. The Product Owner is accountable for maximising it; Evidence-Based Management measures it.",
    "section": "Refresher: Value"
  },
  {
    "id": 1015,
    "area": "Product Value",
    "type": "single",
    "text": "Which statement best describes «Minimum viable product (MVP)»?",
    "options": [
      "The smallest product with which a hypothesis about value can be tested with real users.",
      "A small waterfall inside every Sprint: analysis, then coding, then testing crammed into the last days; items end «done except testing».",
      "Requirements, design and plans become clear during the work rather than being fixed in advance; the Product Backlog and Sprint Backlog are emergent.",
      "A person called Product Owner who may not decide, because the real decisions are made elsewhere."
    ],
    "correct": [
      0
    ],
    "explanation": "Minimum viable product (MVP): The smallest product with which a hypothesis about value can be tested with real users. Not a Scrum Guide term, but useful for ordering the Product Backlog.",
    "section": "Refresher: Minimum viable product (MVP)"
  },
  {
    "id": 1016,
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «Safe-to-fail experiment»?",
    "options": [
      "The smallest product with which a hypothesis about value can be tested with real users.",
      "Written in February 2001 by seventeen practitioners, among them Schwaber and Sutherland.",
      "Following the rules of Scrum without its purpose: events held as rituals, artifacts kept for show, little inspection and adaptation.",
      "A small, inexpensive trial whose failure teaches something without causing serious damage."
    ],
    "correct": [
      3
    ],
    "explanation": "Safe-to-fail experiment: A small, inexpensive trial whose failure teaches something without causing serious damage. The Sprint limits the cost of a wrong turn to at most one Sprint.",
    "section": "Refresher: Safe-to-fail experiment"
  },
  {
    "id": 1017,
    "area": "Coaching",
    "type": "single",
    "text": "Which statement best describes «Leaders who serve»?",
    "options": [
      "Empirical (adaptive): decide on the basis of what is observed and adjust.",
      "A Daily Scrum turned into a report to the Scrum Master or a manager instead of the Developers' planning event for the Sprint Goal.",
      "The benefit a product creates for customers, users and the organisation.",
      "Leadership that enables others instead of commanding them."
    ],
    "correct": [
      3
    ],
    "explanation": "Leaders who serve: Leadership that enables others instead of commanding them. The Scrum Master is a true leader who serves the Scrum Team and the organisation; earlier Guides said «servant leader».",
    "section": "Refresher: Leaders who serve"
  },
  {
    "id": 1018,
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «Framework versus methodology»?",
    "options": [
      "Following the rules of Scrum without its purpose: events held as rituals, artifacts kept for show, little inspection and adaptation.",
      "Principle that a decision is taken at the lowest level able to take it well; the higher level helps where the lower cannot, but does not take over.",
      "Term from Dave West at Forrester (2011): Sprints in the middle, but analysis up front and testing and release at the end remain sequential phases.",
      "A framework provides structure and leaves the practices open; a methodology prescribes them."
    ],
    "correct": [
      3
    ],
    "explanation": "Framework versus methodology: A framework provides structure and leaves the practices open; a methodology prescribes them. Scrum is a deliberately incomplete framework.",
    "section": "Refresher: Framework versus methodology"
  },
  {
    "id": 1019,
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «Mechanical Scrum»?",
    "options": [
      "Term from Dave West at Forrester (2011): Sprints in the middle, but analysis up front and testing and release at the end remain sequential phases.",
      "Empirical (adaptive): decide on the basis of what is observed and adjust.",
      "Following the rules of Scrum without its purpose: events held as rituals, artifacts kept for show, little inspection and adaptation.",
      "Leadership that enables others instead of commanding them."
    ],
    "correct": [
      2
    ],
    "explanation": "Mechanical Scrum: Following the rules of Scrum without its purpose: events held as rituals, artifacts kept for show, little inspection and adaptation.",
    "section": "Refresher: Mechanical Scrum"
  },
  {
    "id": 1020,
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «Zombie Scrum»?",
    "options": [
      "Term from Scrum.org trainers for teams that look like Scrum from the outside but deliver no valuable, usable Increment and get no real feedback.",
      "The cycle from action to observed result to the next decision.",
      "Work in repeated cycles in which the result is revised and improved each time.",
      "A person called Product Owner who may not decide, because the real decisions are made elsewhere."
    ],
    "correct": [
      0
    ],
    "explanation": "Zombie Scrum: Term from Scrum.org trainers for teams that look like Scrum from the outside but deliver no valuable, usable Increment and get no real feedback.",
    "section": "Refresher: Zombie Scrum"
  },
  {
    "id": 1021,
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «ScrumBut»?",
    "options": [
      "A Sprint reserved for testing, fixing and stabilising – a sign that earlier Increments were not really Done.",
      "Term from Scrum.org trainers for teams that look like Scrum from the outside but deliver no valuable, usable Increment and get no real feedback.",
      "A pace the team can keep up indefinitely, without overtime as the norm (agile principle 8).",
      "Scrum.org's name for bending a Scrum rule so that a problem no longer hurts: «We use Scrum, but (reason), so (workaround)»."
    ],
    "correct": [
      3
    ],
    "explanation": "ScrumBut: Scrum.org's name for bending a Scrum rule so that a problem no longer hurts: «We use Scrum, but (reason), so (workaround)». The dysfunction stays – it is only made invisible.",
    "section": "Refresher: ScrumBut"
  },
  {
    "id": 1022,
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «Dark Scrum»?",
    "options": [
      "Ron Jeffries' term (2016) for Scrum used as an instrument of pressure: forecasts treated as promises, Sprint Goals imposed, overtime before every Sprint Review.",
      "Sequential phases – requirements, design, build, test, operation – each finished before the next starts; feedback from users comes late.",
      "The cycle from action to observed result to the next decision.",
      "A small waterfall inside every Sprint: analysis, then coding, then testing crammed into the last days; items end «done except testing»."
    ],
    "correct": [
      0
    ],
    "explanation": "Dark Scrum: Ron Jeffries' term (2016) for Scrum used as an instrument of pressure: forecasts treated as promises, Sprint Goals imposed, overtime before every Sprint Review.",
    "section": "Refresher: Dark Scrum"
  },
  {
    "id": 1023,
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «Flaccid Scrum»?",
    "options": [
      "Requirements, design and plans become clear during the work rather than being fixed in advance; the Product Backlog and Sprint Backlog are emergent.",
      "Sequential phases – requirements, design, build, test, operation – each finished before the next starts; feedback from users comes late.",
      "John Cutler's term (2016) for an organisation that measures success by features shipped, not by the value they create.",
      "Martin Fowler's term (2009) for Scrum events without technical practices: the code base decays and every Sprint delivers less."
    ],
    "correct": [
      3
    ],
    "explanation": "Flaccid Scrum: Martin Fowler's term (2009) for Scrum events without technical practices: the code base decays and every Sprint delivers less.",
    "section": "Refresher: Flaccid Scrum"
  },
  {
    "id": 1024,
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «Water-Scrum-Fall»?",
    "options": [
      "A Sprint reserved for testing, fixing and stabilising – a sign that earlier Increments were not really Done.",
      "Term from Dave West at Forrester (2011): Sprints in the middle, but analysis up front and testing and release at the end remain sequential phases.",
      "Martin Fowler's term (2009) for Scrum events without technical practices: the code base decays and every Sprint delivers less.",
      "Twelve principles behind the manifesto, e.g. early and continuous delivery, welcoming change, frequent delivery, working software as the measure of progress, sustainable pace, technical excellence, simplicity, self-organising teams, …"
    ],
    "correct": [
      1
    ],
    "explanation": "Water-Scrum-Fall: Term from Dave West at Forrester (2011): Sprints in the middle, but analysis up front and testing and release at the end remain sequential phases.",
    "section": "Refresher: Water-Scrum-Fall"
  },
  {
    "id": 1025,
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «Scrummerfall»?",
    "options": [
      "John Cutler's term (2016) for an organisation that measures success by features shipped, not by the value they create.",
      "Written in February 2001 by seventeen practitioners, among them Schwaber and Sutherland.",
      "Requirements, design and plans become clear during the work rather than being fixed in advance; the Product Backlog and Sprint Backlog are emergent.",
      "A small waterfall inside every Sprint: analysis, then coding, then testing crammed into the last days; items end «done except testing»."
    ],
    "correct": [
      3
    ],
    "explanation": "Scrummerfall: A small waterfall inside every Sprint: analysis, then coding, then testing crammed into the last days; items end «done except testing».",
    "section": "Refresher: Scrummerfall"
  },
  {
    "id": 1026,
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «Cargo-cult agile»?",
    "options": [
      "Copying the visible rituals of agile work without understanding their purpose – after Feynman's «cargo cult science»",
      "Martin Fowler's term (2009) for Scrum events without technical practices: the code base decays and every Sprint delivers less.",
      "Leadership that enables others instead of commanding them.",
      "A small waterfall inside every Sprint: analysis, then coding, then testing crammed into the last days; items end «done except testing»."
    ],
    "correct": [
      0
    ],
    "explanation": "Cargo-cult agile: Copying the visible rituals of agile work without understanding their purpose – after Feynman's «cargo cult science» (1974). Boards and stand-ups exist, but no decision ever changes.",
    "section": "Refresher: Cargo-cult agile"
  },
  {
    "id": 1027,
    "area": "Product Value",
    "type": "single",
    "text": "Which statement best describes «Feature factory»?",
    "options": [
      "John Cutler's term (2016) for an organisation that measures success by features shipped, not by the value they create.",
      "A Sprint reserved for testing, fixing and stabilising – a sign that earlier Increments were not really Done.",
      "Leadership that enables others instead of commanding them.",
      "Martin Fowler's term (2009) for Scrum events without technical practices: the code base decays and every Sprint delivers less."
    ],
    "correct": [
      0
    ],
    "explanation": "Feature factory: John Cutler's term (2016) for an organisation that measures success by features shipped, not by the value they create.",
    "section": "Refresher: Feature factory"
  },
  {
    "id": 1028,
    "area": "Done",
    "type": "single",
    "text": "Which statement best describes «Hardening Sprint»?",
    "options": [
      "A framework provides structure and leaves the practices open; a methodology prescribes them.",
      "A Sprint reserved for testing, fixing and stabilising – a sign that earlier Increments were not really Done.",
      "A Daily Scrum turned into a report to the Scrum Master or a manager instead of the Developers' planning event for the Sprint Goal.",
      "The smallest product with which a hypothesis about value can be tested with real users."
    ],
    "correct": [
      1
    ],
    "explanation": "Hardening Sprint: A Sprint reserved for testing, fixing and stabilising – a sign that earlier Increments were not really Done. Scrum knows no special Sprint types.",
    "section": "Refresher: Hardening Sprint"
  },
  {
    "id": 1029,
    "area": "Events",
    "type": "single",
    "text": "Which statement best describes «Status-report Daily Scrum»?",
    "options": [
      "A Daily Scrum turned into a report to the Scrum Master or a manager instead of the Developers' planning event for the Sprint Goal.",
      "Complicated: experts can work out the answer in advance.",
      "The benefit a product creates for customers, users and the organisation.",
      "Scrum.org's name for bending a Scrum rule so that a problem no longer hurts: «We use Scrum, but (reason), so (workaround)»."
    ],
    "correct": [
      0
    ],
    "explanation": "Status-report Daily Scrum: A Daily Scrum turned into a report to the Scrum Master or a manager instead of the Developers' planning event for the Sprint Goal.",
    "section": "Refresher: Status-report Daily Scrum"
  },
  {
    "id": 1030,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Which statement best describes «Velocity as a target»?",
    "options": [
      "A Sprint reserved for testing, fixing and stabilising – a sign that earlier Increments were not really Done.",
      "The smallest product with which a hypothesis about value can be tested with real users.",
      "Using velocity to compare teams or judge performance.",
      "Martin Fowler's term (2009) for Scrum events without technical practices: the code base decays and every Sprint delivers less."
    ],
    "correct": [
      2
    ],
    "explanation": "Velocity as a target: Using velocity to compare teams or judge performance. By Goodhart's law it stops being a useful measure: estimates inflate and quality drops.",
    "section": "Refresher: Velocity as a target"
  },
  {
    "id": 1031,
    "area": "Scrum Team",
    "type": "single",
    "text": "Which statement best describes «Proxy Product Owner»?",
    "options": [
      "The cycle from action to observed result to the next decision.",
      "A person called Product Owner who may not decide, because the real decisions are made elsewhere.",
      "Empirical (adaptive): decide on the basis of what is observed and adjust.",
      "The benefit a product creates for customers, users and the organisation."
    ],
    "correct": [
      1
    ],
    "explanation": "Proxy Product Owner: A person called Product Owner who may not decide, because the real decisions are made elsewhere. Scrum requires one accountable Product Owner whose decisions are respected.",
    "section": "Refresher: Proxy Product Owner"
  },
  {
    "id": 1032,
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «Scrum»?",
    "options": [
      "Pillar of empiricism: if something deviates beyond acceptable limits, the process or product is adjusted as soon as possible.",
      "Pillar of empiricism: artifacts and progress toward agreed goals are inspected frequently and diligently.",
      "The team and its stakeholders are open about the work and its challenges.",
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
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «Scrum Guide»?",
    "options": [
      "Work in which more is unknown than known and cause and effect become clear only afterwards – the domain Scrum is made for.",
      "The team's primary … is the work of the Sprint.",
      "The definition of Scrum by Ken Schwaber and Jeff Sutherland; current version November 2020, freely available under CC BY-SA 4.0.",
      "Pillar of empiricism: the process and the work are visible to those doing it and those receiving it."
    ],
    "correct": [
      2
    ],
    "explanation": "Scrum Guide: The definition of Scrum by Ken Schwaber and Jeff Sutherland; current version November 2020, freely available under CC BY-SA 4.0.",
    "section": "Refresher: Scrum Guide"
  },
  {
    "id": 1034,
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «Complex problem»?",
    "options": [
      "Work in which more is unknown than known and cause and effect become clear only afterwards – the domain Scrum is made for.",
      "Pillar of empiricism: the process and the work are visible to those doing it and those receiving it.",
      "Team members … each other as capable, independent people and are respected as such.",
      "Scrum Teams decide internally who does what, when and how (2020 Guide; earlier «self-organising»)."
    ],
    "correct": [
      0
    ],
    "explanation": "Complex problem: Work in which more is unknown than known and cause and effect become clear only afterwards – the domain Scrum is made for.",
    "section": "Refresher: Complex problem"
  },
  {
    "id": 1035,
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «Empiricism»?",
    "options": [
      "Knowledge comes from experience; decisions are based on what is observed.",
      "Reduces waste and focuses on the essentials; the second foundation of Scrum.",
      "The team's primary … is the work of the Sprint.",
      "A lightweight framework that helps people, teams and organisations generate value through adaptive solutions for complex problems."
    ],
    "correct": [
      0
    ],
    "explanation": "Empiricism: Knowledge comes from experience; decisions are based on what is observed. One of the two foundations of Scrum.",
    "section": "Refresher: Empiricism"
  },
  {
    "id": 1036,
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «Lean thinking»?",
    "options": [
      "Reduces waste and focuses on the essentials; the second foundation of Scrum.",
      "Pillar of empiricism: the process and the work are visible to those doing it and those receiving it.",
      "Pillar of empiricism: if something deviates beyond acceptable limits, the process or product is adjusted as soon as possible.",
      "The team's primary … is the work of the Sprint."
    ],
    "correct": [
      0
    ],
    "explanation": "Lean thinking: Reduces waste and focuses on the essentials; the second foundation of Scrum.",
    "section": "Refresher: Lean thinking"
  },
  {
    "id": 1037,
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «Transparency»?",
    "options": [
      "Work in which more is unknown than known and cause and effect become clear only afterwards – the domain Scrum is made for.",
      "Pillar of empiricism: artifacts and progress toward agreed goals are inspected frequently and diligently.",
      "A lightweight framework that helps people, teams and organisations generate value through adaptive solutions for complex problems.",
      "Pillar of empiricism: the process and the work are visible to those doing it and those receiving it."
    ],
    "correct": [
      3
    ],
    "explanation": "Transparency: Pillar of empiricism: the process and the work are visible to those doing it and those receiving it.",
    "section": "Refresher: Transparency"
  },
  {
    "id": 1038,
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «Inspection»?",
    "options": [
      "Pillar of empiricism: artifacts and progress toward agreed goals are inspected frequently and diligently.",
      "A lightweight framework that helps people, teams and organisations generate value through adaptive solutions for complex problems.",
      "Pillar of empiricism: the process and the work are visible to those doing it and those receiving it.",
      "The definition of Scrum by Ken Schwaber and Jeff Sutherland; current version November 2020, freely available under CC BY-SA 4.0."
    ],
    "correct": [
      0
    ],
    "explanation": "Inspection: Pillar of empiricism: artifacts and progress toward agreed goals are inspected frequently and diligently.",
    "section": "Refresher: Inspection"
  },
  {
    "id": 1039,
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «Adaptation»?",
    "options": [
      "The team and its stakeholders are open about the work and its challenges.",
      "The team's primary … is the work of the Sprint.",
      "Commitment, focus, openness, respect and courage; living them makes the pillars of empiricism work.",
      "Pillar of empiricism: if something deviates beyond acceptable limits, the process or product is adjusted as soon as possible."
    ],
    "correct": [
      3
    ],
    "explanation": "Adaptation: Pillar of empiricism: if something deviates beyond acceptable limits, the process or product is adjusted as soon as possible.",
    "section": "Refresher: Adaptation"
  },
  {
    "id": 1040,
    "area": "Scrum Values",
    "type": "single",
    "text": "Which statement best describes «Scrum Values»?",
    "options": [
      "Work in which more is unknown than known and cause and effect become clear only afterwards – the domain Scrum is made for.",
      "Scrum Teams decide internally who does what, when and how (2020 Guide; earlier «self-organising»).",
      "The team commits to achieving its goals and to supporting each other – not to finishing every selected item.",
      "Commitment, focus, openness, respect and courage; living them makes the pillars of empiricism work."
    ],
    "correct": [
      3
    ],
    "explanation": "Scrum Values: Commitment, focus, openness, respect and courage; living them makes the pillars of empiricism work.",
    "section": "Refresher: Scrum Values"
  },
  {
    "id": 1041,
    "area": "Scrum Values",
    "type": "single",
    "text": "Which statement best describes «Commitment (value)»?",
    "options": [
      "Knowledge comes from experience; decisions are based on what is observed.",
      "The team commits to achieving its goals and to supporting each other – not to finishing every selected item.",
      "The team has the … to do the right thing and work on tough problems.",
      "Pillar of empiricism: artifacts and progress toward agreed goals are inspected frequently and diligently."
    ],
    "correct": [
      1
    ],
    "explanation": "Commitment (value): The team commits to achieving its goals and to supporting each other – not to finishing every selected item.",
    "section": "Refresher: Commitment (value)"
  },
  {
    "id": 1042,
    "area": "Scrum Values",
    "type": "single",
    "text": "Which statement best describes «Focus (value)»?",
    "options": [
      "The team commits to achieving its goals and to supporting each other – not to finishing every selected item.",
      "The team and its stakeholders are open about the work and its challenges.",
      "The definition of Scrum by Ken Schwaber and Jeff Sutherland; current version November 2020, freely available under CC BY-SA 4.0.",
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
    "area": "Scrum Values",
    "type": "single",
    "text": "Which statement best describes «Openness (value)»?",
    "options": [
      "The team and its stakeholders are open about the work and its challenges.",
      "The team commits to achieving its goals and to supporting each other – not to finishing every selected item.",
      "The team's primary … is the work of the Sprint.",
      "Scrum Teams decide internally who does what, when and how (2020 Guide; earlier «self-organising»)."
    ],
    "correct": [
      0
    ],
    "explanation": "Openness (value): The team and its stakeholders are open about the work and its challenges.",
    "section": "Refresher: Openness (value)"
  },
  {
    "id": 1044,
    "area": "Scrum Values",
    "type": "single",
    "text": "Which statement best describes «Respect (value)»?",
    "options": [
      "The team's primary … is the work of the Sprint.",
      "Scrum Teams decide internally who does what, when and how (2020 Guide; earlier «self-organising»).",
      "The team has the … to do the right thing and work on tough problems.",
      "Team members … each other as capable, independent people and are respected as such."
    ],
    "correct": [
      3
    ],
    "explanation": "Respect (value): Team members respect each other as capable, independent people and are respected as such.",
    "section": "Refresher: Respect (value)"
  },
  {
    "id": 1045,
    "area": "Scrum Values",
    "type": "single",
    "text": "Which statement best describes «Courage (value)»?",
    "options": [
      "Knowledge comes from experience; decisions are based on what is observed.",
      "The team has the … to do the right thing and work on tough problems.",
      "Pillar of empiricism: the process and the work are visible to those doing it and those receiving it.",
      "Team members … each other as capable, independent people and are respected as such."
    ],
    "correct": [
      1
    ],
    "explanation": "Courage (value): The team has the courage to do the right thing and work on tough problems.",
    "section": "Refresher: Courage (value)"
  },
  {
    "id": 1046,
    "area": "Self-Managing Teams",
    "type": "single",
    "text": "Which statement best describes «Self-managing»?",
    "options": [
      "Scrum Teams decide internally who does what, when and how (2020 Guide; earlier «self-organising»).",
      "The team's primary … is the work of the Sprint.",
      "Pillar of empiricism: artifacts and progress toward agreed goals are inspected frequently and diligently.",
      "The team and its stakeholders are open about the work and its challenges."
    ],
    "correct": [
      0
    ],
    "explanation": "Self-managing: Scrum Teams decide internally who does what, when and how (2020 Guide; earlier «self-organising»).",
    "section": "Refresher: Self-managing"
  },
  {
    "id": 1047,
    "area": "Scrum Team",
    "type": "single",
    "text": "Which statement best describes «Scrum Team»?",
    "options": [
      "A model of eight stances a Scrum Master switches between: servant leader, facilitator, coach, teacher, mentor, manager, impediment remover, change agent (Barry Overeem, 2016).",
      "Deep expertise in one area plus enough knowledge in neighbouring areas to help there.",
      "The team has all the skills necessary to create value each Sprint.",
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
    "area": "Scrum Team",
    "type": "single",
    "text": "Which statement best describes «Accountability»?",
    "options": [
      "The 2020 Guide speaks of accountabilities (Developers, Product Owner, Scrum Master) instead of roles.",
      "Scrum.org's eight choices for a Scrum Master: teacher, mentor, coach, facilitator, uphold Scrum, take action, actively do nothing, point north.",
      "A model of eight stances a Scrum Master switches between: servant leader, facilitator, coach, teacher, mentor, manager, impediment remover, change agent (Barry Overeem, 2016).",
      "Participatory, healthy, transparency, process, purposeful – five principles from Scrum.org that complement the Scrum Values."
    ],
    "correct": [
      0
    ],
    "explanation": "Accountability: The 2020 Guide speaks of accountabilities (Developers, Product Owner, Scrum Master) instead of roles.",
    "section": "Refresher: Accountability"
  },
  {
    "id": 1049,
    "area": "Scrum Team",
    "type": "single",
    "text": "Which statement best describes «Developers (accountability)»?",
    "options": [
      "Participatory, healthy, transparency, process, purposeful – five principles from Scrum.org that complement the Scrum Values.",
      "Helping people find their own answers through questions; the coach stays neutral.",
      "Everyone in the Scrum Team who creates any aspect of a usable Increment; accountable for the Sprint Backlog, the Definition of Done, daily adaptation and holding each other accountable.",
      "Accountable for maximising the value of the product and for effective Product Backlog management; one person, not a committee."
    ],
    "correct": [
      2
    ],
    "explanation": "Developers (accountability): Everyone in the Scrum Team who creates any aspect of a usable Increment; accountable for the Sprint Backlog, the Definition of Done, daily adaptation and holding each other accountable.",
    "section": "Refresher: Developers (accountability)"
  },
  {
    "id": 1050,
    "area": "Scrum Team",
    "type": "single",
    "text": "Which statement best describes «Product Owner (accountability)»?",
    "options": [
      "Accountable for maximising the value of the product and for effective Product Backlog management; one person, not a committee.",
      "Deep expertise in one area plus enough knowledge in neighbouring areas to help there.",
      "Helping people find their own answers through questions; the coach stays neutral.",
      "Helping a group reach its goal by designing and guiding the conversation without deciding the content."
    ],
    "correct": [
      0
    ],
    "explanation": "Product Owner (accountability): Accountable for maximising the value of the product and for effective Product Backlog management; one person, not a committee.",
    "section": "Refresher: Product Owner (accountability)"
  },
  {
    "id": 1051,
    "area": "Scrum Team",
    "type": "single",
    "text": "Which statement best describes «Scrum Master (accountability)»?",
    "options": [
      "Accountable for establishing Scrum as defined in the Scrum Guide and for the Scrum Team's effectiveness; serves the team, the Product Owner and the organisation.",
      "Helping people find their own answers through questions; the coach stays neutral.",
      "Accountable for maximising the value of the product and for effective Product Backlog management; one person, not a committee.",
      "Typically 10 or fewer people; a team that grows too large reorganises into several Scrum Teams on the same product."
    ],
    "correct": [
      0
    ],
    "explanation": "Scrum Master (accountability): Accountable for establishing Scrum as defined in the Scrum Guide and for the Scrum Team's effectiveness; serves the team, the Product Owner and the organisation.",
    "section": "Refresher: Scrum Master (accountability)"
  },
  {
    "id": 1052,
    "area": "Self-Managing Teams",
    "type": "single",
    "text": "Which statement best describes «Cross-functional»?",
    "options": [
      "The team has all the skills necessary to create value each Sprint.",
      "Anything that blocks the team's progress and that it cannot resolve on its own; the Scrum Master causes its removal.",
      "Everyone in the Scrum Team who creates any aspect of a usable Increment; accountable for the Sprint Backlog, the Definition of Done, daily adaptation and holding each other accountable.",
      "The 2020 Guide speaks of accountabilities (Developers, Product Owner, Scrum Master) instead of roles."
    ],
    "correct": [
      0
    ],
    "explanation": "Cross-functional: The team has all the skills necessary to create value each Sprint.",
    "section": "Refresher: Cross-functional"
  },
  {
    "id": 1053,
    "area": "Scrum Team",
    "type": "single",
    "text": "Which statement best describes «Team size»?",
    "options": [
      "The 2020 Guide speaks of accountabilities (Developers, Product Owner, Scrum Master) instead of roles.",
      "Participatory, healthy, transparency, process, purposeful – five principles from Scrum.org that complement the Scrum Values.",
      "Anything that blocks the team's progress and that it cannot resolve on its own; the Scrum Master causes its removal.",
      "Typically 10 or fewer people; a team that grows too large reorganises into several Scrum Teams on the same product."
    ],
    "correct": [
      3
    ],
    "explanation": "Team size: Typically 10 or fewer people; a team that grows too large reorganises into several Scrum Teams on the same product.",
    "section": "Refresher: Team size"
  },
  {
    "id": 1054,
    "area": "Self-Managing Teams",
    "type": "single",
    "text": "Which statement best describes «Impediment»?",
    "options": [
      "Participatory, healthy, transparency, process, purposeful – five principles from Scrum.org that complement the Scrum Values.",
      "One Scrum Master, one Product Owner and Developers; no sub-teams, no hierarchy; cross-functional, self-managing, typically 10 or fewer people.",
      "Helping people find their own answers through questions; the coach stays neutral.",
      "Anything that blocks the team's progress and that it cannot resolve on its own; the Scrum Master causes its removal."
    ],
    "correct": [
      3
    ],
    "explanation": "Impediment: Anything that blocks the team's progress and that it cannot resolve on its own; the Scrum Master causes its removal.",
    "section": "Refresher: Impediment"
  },
  {
    "id": 1055,
    "area": "Facilitation",
    "type": "single",
    "text": "Which statement best describes «Facilitation»?",
    "options": [
      "Everyone in the Scrum Team who creates any aspect of a usable Increment; accountable for the Sprint Backlog, the Definition of Done, daily adaptation and holding each other accountable.",
      "A model of eight stances a Scrum Master switches between: servant leader, facilitator, coach, teacher, mentor, manager, impediment remover, change agent (Barry Overeem, 2016).",
      "Scrum.org's eight choices for a Scrum Master: teacher, mentor, coach, facilitator, uphold Scrum, take action, actively do nothing, point north.",
      "Helping a group reach its goal by designing and guiding the conversation without deciding the content."
    ],
    "correct": [
      3
    ],
    "explanation": "Facilitation: Helping a group reach its goal by designing and guiding the conversation without deciding the content.",
    "section": "Refresher: Facilitation"
  },
  {
    "id": 1056,
    "area": "Facilitation",
    "type": "single",
    "text": "Which statement best describes «Facilitation principles»?",
    "options": [
      "One Scrum Master, one Product Owner and Developers; no sub-teams, no hierarchy; cross-functional, self-managing, typically 10 or fewer people.",
      "Participatory, healthy, transparency, process, purposeful – five principles from Scrum.org that complement the Scrum Values.",
      "Helping people find their own answers through questions; the coach stays neutral.",
      "Accountable for establishing Scrum as defined in the Scrum Guide and for the Scrum Team's effectiveness; serves the team, the Product Owner and the organisation."
    ],
    "correct": [
      1
    ],
    "explanation": "Facilitation principles: Participatory, healthy, transparency, process, purposeful – five principles from Scrum.org that complement the Scrum Values.",
    "section": "Refresher: Facilitation principles"
  },
  {
    "id": 1057,
    "area": "Coaching",
    "type": "single",
    "text": "Which statement best describes «Coaching»?",
    "options": [
      "Helping people find their own answers through questions; the coach stays neutral.",
      "Scrum.org's eight choices for a Scrum Master: teacher, mentor, coach, facilitator, uphold Scrum, take action, actively do nothing, point north.",
      "Helping a group reach its goal by designing and guiding the conversation without deciding the content.",
      "Accountable for maximising the value of the product and for effective Product Backlog management; one person, not a committee."
    ],
    "correct": [
      0
    ],
    "explanation": "Coaching: Helping people find their own answers through questions; the coach stays neutral. Differs from teaching (giving knowledge) and mentoring (sharing own experience and advice).",
    "section": "Refresher: Coaching"
  },
  {
    "id": 1058,
    "area": "Coaching",
    "type": "single",
    "text": "Which statement best describes «Scrum Master stances»?",
    "options": [
      "A model of eight stances a Scrum Master switches between: servant leader, facilitator, coach, teacher, mentor, manager, impediment remover, change agent (Barry Overeem, 2016).",
      "Helping a group reach its goal by designing and guiding the conversation without deciding the content.",
      "Helping people find their own answers through questions; the coach stays neutral.",
      "The 2020 Guide speaks of accountabilities (Developers, Product Owner, Scrum Master) instead of roles."
    ],
    "correct": [
      0
    ],
    "explanation": "Scrum Master stances: A model of eight stances a Scrum Master switches between: servant leader, facilitator, coach, teacher, mentor, manager, impediment remover, change agent (Barry Overeem, 2016).",
    "section": "Refresher: Scrum Master stances"
  },
  {
    "id": 1059,
    "area": "Coaching",
    "type": "single",
    "text": "Which statement best describes «Scrum Master skill wheel»?",
    "options": [
      "Anything that blocks the team's progress and that it cannot resolve on its own; the Scrum Master causes its removal.",
      "Typically 10 or fewer people; a team that grows too large reorganises into several Scrum Teams on the same product.",
      "Everyone in the Scrum Team who creates any aspect of a usable Increment; accountable for the Sprint Backlog, the Definition of Done, daily adaptation and holding each other accountable.",
      "Scrum.org's eight choices for a Scrum Master: teacher, mentor, coach, facilitator, uphold Scrum, take action, actively do nothing, point north."
    ],
    "correct": [
      3
    ],
    "explanation": "Scrum Master skill wheel: Scrum.org's eight choices for a Scrum Master: teacher, mentor, coach, facilitator, uphold Scrum, take action, actively do nothing, point north.",
    "section": "Refresher: Scrum Master skill wheel"
  },
  {
    "id": 1060,
    "area": "Self-Managing Teams",
    "type": "single",
    "text": "Which statement best describes «T-shaped skills»?",
    "options": [
      "Participatory, healthy, transparency, process, purposeful – five principles from Scrum.org that complement the Scrum Values.",
      "Typically 10 or fewer people; a team that grows too large reorganises into several Scrum Teams on the same product.",
      "A model of eight stances a Scrum Master switches between: servant leader, facilitator, coach, teacher, mentor, manager, impediment remover, change agent (Barry Overeem, 2016).",
      "Deep expertise in one area plus enough knowledge in neighbouring areas to help there."
    ],
    "correct": [
      3
    ],
    "explanation": "T-shaped skills: Deep expertise in one area plus enough knowledge in neighbouring areas to help there.",
    "section": "Refresher: T-shaped skills"
  },
  {
    "id": 1061,
    "area": "Events",
    "type": "single",
    "text": "Which statement best describes «Sprint»?",
    "options": [
      "An emergent, ordered list of what is needed to improve the product; the single source of work for the Scrum Team.",
      "Fixed-length event of one month or less that contains all other events; a new … starts immediately after the previous one.",
      "Ongoing activity of breaking down and adding detail to Product Backlog items; the Developers size the items.",
      "Anything that blocks the team's progress and that it cannot resolve on its own; the Scrum Master causes its removal."
    ],
    "correct": [
      1
    ],
    "explanation": "Sprint: Fixed-length event of one month or less that contains all other events; a new Sprint starts immediately after the previous one.",
    "section": "Refresher: Sprint"
  },
  {
    "id": 1062,
    "area": "Events",
    "type": "single",
    "text": "Which statement best describes «Timebox»?",
    "options": [
      "Working session in which the Scrum Team and key stakeholders inspect the outcome of the Sprint and decide on adaptations; at most 4 hours for a one-month Sprint.",
      "A maximum duration for an event; the Guide's timeboxes apply to a one-month Sprint and are usually shorter for shorter Sprints.",
      "Plans ways to increase quality and effectiveness; concludes the Sprint; at most 3 hours for a one-month Sprint.",
      "A Sprint may be cancelled if the Sprint Goal becomes obsolete; only the Product Owner has the authority."
    ],
    "correct": [
      1
    ],
    "explanation": "Timebox: A maximum duration for an event; the Guide's timeboxes apply to a one-month Sprint and are usually shorter for shorter Sprints.",
    "section": "Refresher: Timebox"
  },
  {
    "id": 1063,
    "area": "Events",
    "type": "single",
    "text": "Which statement best describes «Sprint cancellation»?",
    "options": [
      "Plans ways to increase quality and effectiveness; concludes the Sprint; at most 3 hours for a one-month Sprint.",
      "The single objective for the Sprint and the commitment of the Sprint Backlog; created in Sprint Planning, flexible in the exact work.",
      "A maximum duration for an event; the Guide's timeboxes apply to a one-month Sprint and are usually shorter for shorter Sprints.",
      "A Sprint may be cancelled if the Sprint Goal becomes obsolete; only the Product Owner has the authority."
    ],
    "correct": [
      3
    ],
    "explanation": "Sprint cancellation: A Sprint may be cancelled if the Sprint Goal becomes obsolete; only the Product Owner has the authority.",
    "section": "Refresher: Sprint cancellation"
  },
  {
    "id": 1064,
    "area": "Events",
    "type": "single",
    "text": "Which statement best describes «Sprint Planning»?",
    "options": [
      "Starts the Sprint; answers why the Sprint is valuable, what can be Done and how; at most 8 hours for a one-month Sprint.",
      "15-minute event for the Developers to inspect progress toward the Sprint Goal and adapt the Sprint Backlog; same time and place every working day.",
      "Plans ways to increase quality and effectiveness; concludes the Sprint; at most 3 hours for a one-month Sprint.",
      "A Sprint may be cancelled if the Sprint Goal becomes obsolete; only the Product Owner has the authority."
    ],
    "correct": [
      0
    ],
    "explanation": "Sprint Planning: Starts the Sprint; answers why the Sprint is valuable, what can be Done and how; at most 8 hours for a one-month Sprint.",
    "section": "Refresher: Sprint Planning"
  },
  {
    "id": 1065,
    "area": "Events",
    "type": "single",
    "text": "Which statement best describes «Daily Scrum»?",
    "options": [
      "15-minute event for the Developers to inspect progress toward the Sprint Goal and adapt the Sprint Backlog; same time and place every working day.",
      "Working session in which the Scrum Team and key stakeholders inspect the outcome of the Sprint and decide on adaptations; at most 4 hours for a one-month Sprint.",
      "Fixed-length event of one month or less that contains all other events; a new … starts immediately after the previous one.",
      "Starts the Sprint; answers why the Sprint is valuable, what can be Done and how; at most 8 hours for a one-month Sprint."
    ],
    "correct": [
      0
    ],
    "explanation": "Daily Scrum: 15-minute event for the Developers to inspect progress toward the Sprint Goal and adapt the Sprint Backlog; same time and place every working day.",
    "section": "Refresher: Daily Scrum"
  },
  {
    "id": 1066,
    "area": "Events",
    "type": "single",
    "text": "Which statement best describes «Sprint Review»?",
    "options": [
      "Plans ways to increase quality and effectiveness; concludes the Sprint; at most 3 hours for a one-month Sprint.",
      "A Sprint may be cancelled if the Sprint Goal becomes obsolete; only the Product Owner has the authority.",
      "15-minute event for the Developers to inspect progress toward the Sprint Goal and adapt the Sprint Backlog; same time and place every working day.",
      "Working session in which the Scrum Team and key stakeholders inspect the outcome of the Sprint and decide on adaptations; at most 4 hours for a one-month Sprint."
    ],
    "correct": [
      3
    ],
    "explanation": "Sprint Review: Working session in which the Scrum Team and key stakeholders inspect the outcome of the Sprint and decide on adaptations; at most 4 hours for a one-month Sprint.",
    "section": "Refresher: Sprint Review"
  },
  {
    "id": 1067,
    "area": "Events",
    "type": "single",
    "text": "Which statement best describes «Sprint Retrospective»?",
    "options": [
      "Working session in which the Scrum Team and key stakeholders inspect the outcome of the Sprint and decide on adaptations; at most 4 hours for a one-month Sprint.",
      "A Sprint may be cancelled if the Sprint Goal becomes obsolete; only the Product Owner has the authority.",
      "Plans ways to increase quality and effectiveness; concludes the Sprint; at most 3 hours for a one-month Sprint.",
      "A maximum duration for an event; the Guide's timeboxes apply to a one-month Sprint and are usually shorter for shorter Sprints."
    ],
    "correct": [
      2
    ],
    "explanation": "Sprint Retrospective: Plans ways to increase quality and effectiveness; concludes the Sprint; at most 3 hours for a one-month Sprint.",
    "section": "Refresher: Sprint Retrospective"
  },
  {
    "id": 1068,
    "area": "Product Backlog Management",
    "type": "single",
    "text": "Which statement best describes «Product Backlog refinement»?",
    "options": [
      "Starts the Sprint; answers why the Sprint is valuable, what can be Done and how; at most 8 hours for a one-month Sprint.",
      "A Sprint may be cancelled if the Sprint Goal becomes obsolete; only the Product Owner has the authority.",
      "Plans ways to increase quality and effectiveness; concludes the Sprint; at most 3 hours for a one-month Sprint.",
      "Ongoing activity of breaking down and adding detail to Product Backlog items; the Developers size the items."
    ],
    "correct": [
      3
    ],
    "explanation": "Product Backlog refinement: Ongoing activity of breaking down and adding detail to Product Backlog items; the Developers size the items.",
    "section": "Refresher: Product Backlog refinement"
  },
  {
    "id": 1069,
    "area": "Artifacts",
    "type": "single",
    "text": "Which statement best describes «Sprint Goal»?",
    "options": [
      "A maximum duration for an event; the Guide's timeboxes apply to a one-month Sprint and are usually shorter for shorter Sprints.",
      "Ongoing activity of breaking down and adding detail to Product Backlog items; the Developers size the items.",
      "Starts the Sprint; answers why the Sprint is valuable, what can be Done and how; at most 8 hours for a one-month Sprint.",
      "The single objective for the Sprint and the commitment of the Sprint Backlog; created in Sprint Planning, flexible in the exact work."
    ],
    "correct": [
      3
    ],
    "explanation": "Sprint Goal: The single objective for the Sprint and the commitment of the Sprint Backlog; created in Sprint Planning, flexible in the exact work.",
    "section": "Refresher: Sprint Goal"
  },
  {
    "id": 1070,
    "area": "Artifacts",
    "type": "single",
    "text": "Which statement best describes «Product Backlog»?",
    "options": [
      "Commitment of the Increment: a formal description of the quality the Increment must meet; work that does not meet it is not part of the Increment.",
      "The future cost of shortcuts; slows change and reduces transparency.",
      "An emergent, ordered list of what is needed to improve the product; the single source of work for the Scrum Team.",
      "A concrete stepping stone toward the Product Goal; additive, thoroughly verified, usable; several may be created per Sprint."
    ],
    "correct": [
      2
    ],
    "explanation": "Product Backlog: An emergent, ordered list of what is needed to improve the product; the single source of work for the Scrum Team.",
    "section": "Refresher: Product Backlog"
  },
  {
    "id": 1071,
    "area": "Artifacts",
    "type": "single",
    "text": "Which statement best describes «Product Goal»?",
    "options": [
      "Commitment of the Product Backlog: a future state of the product; fulfilled or abandoned before the next one is taken on.",
      "An emergent, ordered list of what is needed to improve the product; the single source of work for the Scrum Team.",
      "Sprint Goal (why) + selected Product Backlog items (what) + actionable plan (how); by and for the Developers, updated throughout the Sprint.",
      "Items that can be Done within one Sprint are deemed ready for Sprint Planning; a «Definition of Ready» is a team practice, not part of Scrum."
    ],
    "correct": [
      0
    ],
    "explanation": "Product Goal: Commitment of the Product Backlog: a future state of the product; fulfilled or abandoned before the next one is taken on.",
    "section": "Refresher: Product Goal"
  },
  {
    "id": 1072,
    "area": "Artifacts",
    "type": "single",
    "text": "Which statement best describes «Product Backlog item»?",
    "options": [
      "Sprint Goal (why) + selected Product Backlog items (what) + actionable plan (how); by and for the Developers, updated throughout the Sprint.",
      "The Product Owner orders the Product Backlog – one item first, one second – based on value, risk, dependencies and learning.",
      "Items that can be Done within one Sprint are deemed ready for Sprint Planning; a «Definition of Ready» is a team practice, not part of Scrum.",
      "An entry of the Product Backlog; Scrum prescribes no format; common attributes are description, order and size."
    ],
    "correct": [
      3
    ],
    "explanation": "Product Backlog item: An entry of the Product Backlog; Scrum prescribes no format; common attributes are description, order and size.",
    "section": "Refresher: Product Backlog item"
  },
  {
    "id": 1073,
    "area": "Product Backlog Management",
    "type": "single",
    "text": "Which statement best describes «Ordering»?",
    "options": [
      "Items that can be Done within one Sprint are deemed ready for Sprint Planning; a «Definition of Ready» is a team practice, not part of Scrum.",
      "Work that does not meet the Definition of Done; it cannot be released or presented and returns to the Product Backlog.",
      "The Product Owner orders the Product Backlog – one item first, one second – based on value, risk, dependencies and learning.",
      "The future cost of shortcuts; slows change and reduces transparency."
    ],
    "correct": [
      2
    ],
    "explanation": "Ordering: The Product Owner orders the Product Backlog – one item first, one second – based on value, risk, dependencies and learning.",
    "section": "Refresher: Ordering"
  },
  {
    "id": 1074,
    "area": "Artifacts",
    "type": "single",
    "text": "Which statement best describes «Sprint Backlog»?",
    "options": [
      "Sprint Goal (why) + selected Product Backlog items (what) + actionable plan (how); by and for the Developers, updated throughout the Sprint.",
      "Items that can be Done within one Sprint are deemed ready for Sprint Planning; a «Definition of Ready» is a team practice, not part of Scrum.",
      "A concrete stepping stone toward the Product Goal; additive, thoroughly verified, usable; several may be created per Sprint.",
      "Work that does not meet the Definition of Done; it cannot be released or presented and returns to the Product Backlog."
    ],
    "correct": [
      0
    ],
    "explanation": "Sprint Backlog: Sprint Goal (why) + selected Product Backlog items (what) + actionable plan (how); by and for the Developers, updated throughout the Sprint.",
    "section": "Refresher: Sprint Backlog"
  },
  {
    "id": 1075,
    "area": "Artifacts",
    "type": "single",
    "text": "Which statement best describes «Increment»?",
    "options": [
      "Sprint Goal (why) + selected Product Backlog items (what) + actionable plan (how); by and for the Developers, updated throughout the Sprint.",
      "A concrete stepping stone toward the Product Goal; additive, thoroughly verified, usable; several may be created per Sprint.",
      "An emergent, ordered list of what is needed to improve the product; the single source of work for the Scrum Team.",
      "Work that does not meet the Definition of Done; it cannot be released or presented and returns to the Product Backlog."
    ],
    "correct": [
      1
    ],
    "explanation": "Increment: A concrete stepping stone toward the Product Goal; additive, thoroughly verified, usable; several may be created per Sprint.",
    "section": "Refresher: Increment"
  },
  {
    "id": 1076,
    "area": "Done",
    "type": "single",
    "text": "Which statement best describes «Definition of Done»?",
    "options": [
      "A concrete stepping stone toward the Product Goal; additive, thoroughly verified, usable; several may be created per Sprint.",
      "Commitment of the Increment: a formal description of the quality the Increment must meet; work that does not meet it is not part of the Increment.",
      "Commitment of the Product Backlog: a future state of the product; fulfilled or abandoned before the next one is taken on.",
      "An emergent, ordered list of what is needed to improve the product; the single source of work for the Scrum Team."
    ],
    "correct": [
      1
    ],
    "explanation": "Definition of Done: Commitment of the Increment: a formal description of the quality the Increment must meet; work that does not meet it is not part of the Increment.",
    "section": "Refresher: Definition of Done"
  },
  {
    "id": 1077,
    "area": "Done",
    "type": "single",
    "text": "Which statement best describes «Undone work»?",
    "options": [
      "Work that does not meet the Definition of Done; it cannot be released or presented and returns to the Product Backlog.",
      "An entry of the Product Backlog; Scrum prescribes no format; common attributes are description, order and size.",
      "Items that can be Done within one Sprint are deemed ready for Sprint Planning; a «Definition of Ready» is a team practice, not part of Scrum.",
      "Commitment of the Product Backlog: a future state of the product; fulfilled or abandoned before the next one is taken on."
    ],
    "correct": [
      0
    ],
    "explanation": "Undone work: Work that does not meet the Definition of Done; it cannot be released or presented and returns to the Product Backlog.",
    "section": "Refresher: Undone work"
  },
  {
    "id": 1078,
    "area": "Product Backlog Management",
    "type": "single",
    "text": "Which statement best describes «Ready for selection»?",
    "options": [
      "An emergent, ordered list of what is needed to improve the product; the single source of work for the Scrum Team.",
      "Commitment of the Increment: a formal description of the quality the Increment must meet; work that does not meet it is not part of the Increment.",
      "Items that can be Done within one Sprint are deemed ready for Sprint Planning; a «Definition of Ready» is a team practice, not part of Scrum.",
      "A concrete stepping stone toward the Product Goal; additive, thoroughly verified, usable; several may be created per Sprint."
    ],
    "correct": [
      2
    ],
    "explanation": "Ready for selection: Items that can be Done within one Sprint are deemed ready for Sprint Planning; a «Definition of Ready» is a team practice, not part of Scrum.",
    "section": "Refresher: Ready for selection"
  },
  {
    "id": 1079,
    "area": "Product Value",
    "type": "single",
    "text": "Which statement best describes «Technical debt»?",
    "options": [
      "The future cost of shortcuts; slows change and reduces transparency.",
      "An emergent, ordered list of what is needed to improve the product; the single source of work for the Scrum Team.",
      "An entry of the Product Backlog; Scrum prescribes no format; common attributes are description, order and size.",
      "A concrete stepping stone toward the Product Goal; additive, thoroughly verified, usable; several may be created per Sprint."
    ],
    "correct": [
      0
    ],
    "explanation": "Technical debt: The future cost of shortcuts; slows change and reduces transparency.",
    "section": "Refresher: Technical debt"
  },
  {
    "id": 1080,
    "area": "Product Value",
    "type": "single",
    "text": "Which statement best describes «Product»?",
    "options": [
      "A vehicle to deliver value with a clear boundary, known stakeholders and well-defined users or customers.",
      "Optional charts of remaining or completed work over time; useful, but they do not replace empiricism.",
      "Output is what the team produces; outcome is the change it causes for users and the business.",
      "Scrum.org framework to measure and improve value with four Key Value Areas."
    ],
    "correct": [
      0
    ],
    "explanation": "Product: A vehicle to deliver value with a clear boundary, known stakeholders and well-defined users or customers.",
    "section": "Refresher: Product"
  },
  {
    "id": 1081,
    "area": "Product Backlog Management",
    "type": "single",
    "text": "Which statement best describes «Product Vision»?",
    "options": [
      "The long-term destination of a product; Product Goals are the measurable stepping stones toward it.",
      "Scrum.org framework for 3–9 Scrum Teams on one product, with a … Integration Team; part of the SPS certification.",
      "An expectation based on what has already happened; in complex work never a promise.",
      "Arranging Product Backlog items along the user's journey and slicing them into releases (Jeff Patton)."
    ],
    "correct": [
      0
    ],
    "explanation": "Product Vision: The long-term destination of a product; Product Goals are the measurable stepping stones toward it.",
    "section": "Refresher: Product Vision"
  },
  {
    "id": 1082,
    "area": "Product Value",
    "type": "single",
    "text": "Which statement best describes «Outcome versus output»?",
    "options": [
      "Current Value, Unrealized Value, Time-to-Market and Ability to Innovate.",
      "A vehicle to deliver value with a clear boundary, known stakeholders and well-defined users or customers.",
      "Output is what the team produces; outcome is the change it causes for users and the business.",
      "A forecast stated as probabilities from historical data, usually by Monte Carlo simulation; expresses uncertainty honestly."
    ],
    "correct": [
      2
    ],
    "explanation": "Outcome versus output: Output is what the team produces; outcome is the change it causes for users and the business.",
    "section": "Refresher: Outcome versus output"
  },
  {
    "id": 1083,
    "area": "Product Value",
    "type": "single",
    "text": "Which statement best describes «Evidence-Based Management (EBM)»?",
    "options": [
      "Arranging Product Backlog items along the user's journey and slicing them into releases (Jeff Patton).",
      "Anyone with an interest in the product: users, customers, management, support, compliance.",
      "Scrum.org framework to measure and improve value with four Key Value Areas.",
      "Planning a product from evidence: every Sprint adds a Done Increment and real data, and the forecast is updated at the Sprint Review; the Scrum Master helps the Product Owner establish it."
    ],
    "correct": [
      2
    ],
    "explanation": "Evidence-Based Management (EBM): Scrum.org framework to measure and improve value with four Key Value Areas.",
    "section": "Refresher: Evidence-Based Management (EBM)"
  },
  {
    "id": 1084,
    "area": "Product Value",
    "type": "single",
    "text": "Which statement best describes «Key Value Areas»?",
    "options": [
      "Optional practice: amount of work Done per Sprint; never a productivity measure, never comparable between teams.",
      "Optional charts of remaining or completed work over time; useful, but they do not replace empiricism.",
      "A forecast stated as probabilities from historical data, usually by Monte Carlo simulation; expresses uncertainty honestly.",
      "Current Value, Unrealized Value, Time-to-Market and Ability to Innovate."
    ],
    "correct": [
      3
    ],
    "explanation": "Key Value Areas: Current Value, Unrealized Value, Time-to-Market and Ability to Innovate.",
    "section": "Refresher: Key Value Areas"
  },
  {
    "id": 1085,
    "area": "Product Value",
    "type": "single",
    "text": "Which statement best describes «Key Value Measure»?",
    "options": [
      "A concrete EBM measure for one Key Value Area, such as customer satisfaction, release frequency or defect trends; watched as a trend, never output like velocity.",
      "Planning a product from evidence: every Sprint adds a Done Increment and real data, and the forecast is updated at the Sprint Review; the Scrum Master helps the Product Owner establish it.",
      "Scrum.org framework for 3–9 Scrum Teams on one product, with a … Integration Team; part of the SPS certification.",
      "Making an Increment available to users; possible any time the Product Owner decides; the Sprint Review is not a gate."
    ],
    "correct": [
      0
    ],
    "explanation": "Key Value Measure: A concrete EBM measure for one Key Value Area, such as customer satisfaction, release frequency or defect trends; watched as a trend, never output like velocity.",
    "section": "Refresher: Key Value Measure"
  },
  {
    "id": 1086,
    "area": "Product Value",
    "type": "single",
    "text": "Which statement best describes «EBM experiment loop»?",
    "options": [
      "The difference between the experience customers have and the one they want; EBM measures it as Unrealized Value.",
      "Optional practice: amount of work Done per Sprint; never a productivity measure, never comparable between teams.",
      "Making an Increment available to users; possible any time the Product Owner decides; the Sprint Review is not a gate.",
      "Set a goal, form a hypothesis, run an experiment, inspect the measures, adapt goal or approach: empiricism for the whole product."
    ],
    "correct": [
      3
    ],
    "explanation": "EBM experiment loop: Set a goal, form a hypothesis, run an experiment, inspect the measures, adapt goal or approach: empiricism for the whole product.",
    "section": "Refresher: EBM experiment loop"
  },
  {
    "id": 1087,
    "area": "Product Value",
    "type": "single",
    "text": "Which statement best describes «Satisfaction gap»?",
    "options": [
      "A forecast stated as probabilities from historical data, usually by Monte Carlo simulation; expresses uncertainty honestly.",
      "Optional practice: amount of work Done per Sprint; never a productivity measure, never comparable between teams.",
      "Anyone with an interest in the product: users, customers, management, support, compliance.",
      "The difference between the experience customers have and the one they want; EBM measures it as Unrealized Value."
    ],
    "correct": [
      3
    ],
    "explanation": "Satisfaction gap: The difference between the experience customers have and the one they want; EBM measures it as Unrealized Value.",
    "section": "Refresher: Satisfaction gap"
  },
  {
    "id": 1088,
    "area": "Stakeholders & Customers",
    "type": "single",
    "text": "Which statement best describes «Stakeholder»?",
    "options": [
      "A vehicle to deliver value with a clear boundary, known stakeholders and well-defined users or customers.",
      "A flexible picture of direction, goals and opportunities; deliberately incomplete.",
      "Anyone with an interest in the product: users, customers, management, support, compliance.",
      "Optional practice: amount of work Done per Sprint; never a productivity measure, never comparable between teams."
    ],
    "correct": [
      2
    ],
    "explanation": "Stakeholder: Anyone with an interest in the product: users, customers, management, support, compliance.",
    "section": "Refresher: Stakeholder"
  },
  {
    "id": 1089,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Which statement best describes «Forecast»?",
    "options": [
      "A vehicle to deliver value with a clear boundary, known stakeholders and well-defined users or customers.",
      "Optional practice: amount of work Done per Sprint; never a productivity measure, never comparable between teams.",
      "The difference between the experience customers have and the one they want; EBM measures it as Unrealized Value.",
      "An expectation based on what has already happened; in complex work never a promise."
    ],
    "correct": [
      3
    ],
    "explanation": "Forecast: An expectation based on what has already happened; in complex work never a promise.",
    "section": "Refresher: Forecast"
  },
  {
    "id": 1090,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Which statement best describes «Empirical product planning»?",
    "options": [
      "Planning a product from evidence: every Sprint adds a Done Increment and real data, and the forecast is updated at the Sprint Review; the Scrum Master helps the Product Owner establish it.",
      "Scrum.org framework to measure and improve value with four Key Value Areas.",
      "A flexible picture of direction, goals and opportunities; deliberately incomplete.",
      "Making an Increment available to users; possible any time the Product Owner decides; the Sprint Review is not a gate."
    ],
    "correct": [
      0
    ],
    "explanation": "Empirical product planning: Planning a product from evidence: every Sprint adds a Done Increment and real data, and the forecast is updated at the Sprint Review; the Scrum Master helps the Product Owner establish it.",
    "section": "Refresher: Empirical product planning"
  },
  {
    "id": 1091,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Which statement best describes «Cone of uncertainty»?",
    "options": [
      "Current Value, Unrealized Value, Time-to-Market and Ability to Innovate.",
      "A vehicle to deliver value with a clear boundary, known stakeholders and well-defined users or customers.",
      "Set a goal, form a hypothesis, run an experiment, inspect the measures, adapt goal or approach: empiricism for the whole product.",
      "Uncertainty about scope and dates is largest at the start and narrows as Done Increments arrive; hence forecasts as ranges."
    ],
    "correct": [
      3
    ],
    "explanation": "Cone of uncertainty: Uncertainty about scope and dates is largest at the start and narrows as Done Increments arrive; hence forecasts as ranges.",
    "section": "Refresher: Cone of uncertainty"
  },
  {
    "id": 1092,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Which statement best describes «Burn-down and burn-up chart»?",
    "options": [
      "The long-term destination of a product; Product Goals are the measurable stepping stones toward it.",
      "Optional charts of remaining or completed work over time; useful, but they do not replace empiricism.",
      "A forecast stated as probabilities from historical data, usually by Monte Carlo simulation; expresses uncertainty honestly.",
      "Output is what the team produces; outcome is the change it causes for users and the business."
    ],
    "correct": [
      1
    ],
    "explanation": "Burn-down and burn-up chart: Optional charts of remaining or completed work over time; useful, but they do not replace empiricism.",
    "section": "Refresher: Burn-down and burn-up chart"
  },
  {
    "id": 1093,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Which statement best describes «Probabilistic forecast»?",
    "options": [
      "The difference between the experience customers have and the one they want; EBM measures it as Unrealized Value.",
      "A vehicle to deliver value with a clear boundary, known stakeholders and well-defined users or customers.",
      "Set a goal, form a hypothesis, run an experiment, inspect the measures, adapt goal or approach: empiricism for the whole product.",
      "A forecast stated as probabilities from historical data, usually by Monte Carlo simulation; expresses uncertainty honestly."
    ],
    "correct": [
      3
    ],
    "explanation": "Probabilistic forecast: A forecast stated as probabilities from historical data, usually by Monte Carlo simulation; expresses uncertainty honestly.",
    "section": "Refresher: Probabilistic forecast"
  },
  {
    "id": 1094,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Which statement best describes «Story mapping»?",
    "options": [
      "Output is what the team produces; outcome is the change it causes for users and the business.",
      "Scrum.org framework for 3–9 Scrum Teams on one product, with a … Integration Team; part of the SPS certification.",
      "Arranging Product Backlog items along the user's journey and slicing them into releases (Jeff Patton).",
      "Uncertainty about scope and dates is largest at the start and narrows as Done Increments arrive; hence forecasts as ranges."
    ],
    "correct": [
      2
    ],
    "explanation": "Story mapping: Arranging Product Backlog items along the user's journey and slicing them into releases (Jeff Patton).",
    "section": "Refresher: Story mapping"
  },
  {
    "id": 1095,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Which statement best describes «Product roadmap»?",
    "options": [
      "An expectation based on what has already happened; in complex work never a promise.",
      "Output is what the team produces; outcome is the change it causes for users and the business.",
      "Arranging Product Backlog items along the user's journey and slicing them into releases (Jeff Patton).",
      "A flexible picture of direction, goals and opportunities; deliberately incomplete."
    ],
    "correct": [
      3
    ],
    "explanation": "Product roadmap: A flexible picture of direction, goals and opportunities; deliberately incomplete. Used as a fixed project plan it becomes an anti-pattern.",
    "section": "Refresher: Product roadmap"
  },
  {
    "id": 1096,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Which statement best describes «Velocity»?",
    "options": [
      "Scrum.org framework to measure and improve value with four Key Value Areas.",
      "Arranging Product Backlog items along the user's journey and slicing them into releases (Jeff Patton).",
      "A vehicle to deliver value with a clear boundary, known stakeholders and well-defined users or customers.",
      "Optional practice: amount of work Done per Sprint; never a productivity measure, never comparable between teams."
    ],
    "correct": [
      3
    ],
    "explanation": "Velocity: Optional practice: amount of work Done per Sprint; never a productivity measure, never comparable between teams.",
    "section": "Refresher: Velocity"
  },
  {
    "id": 1097,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Which statement best describes «Release»?",
    "options": [
      "Making an Increment available to users; possible any time the Product Owner decides; the Sprint Review is not a gate.",
      "Scrum.org framework for 3–9 Scrum Teams on one product, with a … Integration Team; part of the SPS certification.",
      "Output is what the team produces; outcome is the change it causes for users and the business.",
      "A forecast stated as probabilities from historical data, usually by Monte Carlo simulation; expresses uncertainty honestly."
    ],
    "correct": [
      0
    ],
    "explanation": "Release: Making an Increment available to users; possible any time the Product Owner decides; the Sprint Review is not a gate.",
    "section": "Refresher: Release"
  },
  {
    "id": 1098,
    "area": "Scrum Team",
    "type": "single",
    "text": "Which statement best describes «Nexus»?",
    "options": [
      "Set a goal, form a hypothesis, run an experiment, inspect the measures, adapt goal or approach: empiricism for the whole product.",
      "A flexible picture of direction, goals and opportunities; deliberately incomplete.",
      "Making an Increment available to users; possible any time the Product Owner decides; the Sprint Review is not a gate.",
      "Scrum.org framework for 3–9 Scrum Teams on one product, with a … Integration Team; part of the SPS certification."
    ],
    "correct": [
      3
    ],
    "explanation": "Nexus: Scrum.org framework for 3–9 Scrum Teams on one product, with a Nexus Integration Team; part of the SPS certification.",
    "section": "Refresher: Nexus"
  },
  {
    "id": 1099,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Which statement best describes «Cumulative flow diagram (CFD)»?",
    "options": [
      "Commitment of the Product Backlog: a future state of the product; fulfilled or abandoned before the next one is taken on.",
      "A lightweight framework that helps people, teams and organisations generate value through adaptive solutions for complex problems.",
      "Forecast that simulates many futures from throughput history and reports probabilities.",
      "Stacked bands of items per state over time; shows WIP, approximate cycle time, throughput and bottlenecks."
    ],
    "correct": [
      3
    ],
    "explanation": "Cumulative flow diagram (CFD): Stacked bands of items per state over time; shows WIP, approximate cycle time, throughput and bottlenecks.",
    "section": "Refresher: Cumulative flow diagram (CFD)"
  },
  {
    "id": 1100,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Which statement best describes «Monte Carlo simulation»?",
    "options": [
      "Forecast that simulates many futures from throughput history and reports probabilities.",
      "Principle that a decision is taken at the lowest level able to take it well; the higher level helps where the lower cannot, but does not take over.",
      "Reduces waste and focuses on the essentials; the second foundation of Scrum.",
      "Stacked bands of items per state over time; shows WIP, approximate cycle time, throughput and bottlenecks."
    ],
    "correct": [
      0
    ],
    "explanation": "Monte Carlo simulation: Forecast that simulates many futures from throughput history and reports probabilities.",
    "section": "Refresher: Monte Carlo simulation"
  }
];
