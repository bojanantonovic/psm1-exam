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
      "A pace the team can keep up indefinitely, without overtime as the norm (agile principle 8).",
      "Term from Scrum.org trainers for teams that look like Scrum from the outside but deliver no valuable, usable Increment and get no real feedback.",
      "Scrum.org's name for bending a Scrum rule so that a problem no longer hurts: «We use Scrum, but (reason), so (workaround)».",
      "Written in February 2001 by seventeen practitioners, among them Schwaber and Sutherland."
    ],
    "correct": [
      3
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
      "Leadership that enables others instead of commanding them.",
      "The cycle from action to observed result to the next decision.",
      "Twelve principles behind the manifesto, e.g. early and continuous delivery, welcoming change, frequent delivery, working software as the measure of progress, sustainable pace, technical excellence, simplicity, self-organising teams, …",
      "Following the rules of Scrum without its purpose: events held as rituals, artifacts kept for show, little inspection and adaptation."
    ],
    "correct": [
      2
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
      "Work in repeated cycles in which the result is revised and improved each time.",
      "A Daily Scrum turned into a report to the Scrum Master or a manager instead of the Developers' planning event for the Sprint Goal.",
      "Copying the visible rituals of agile work without understanding their purpose – after Feynman's «cargo cult science»",
      "A pace the team can keep up indefinitely, without overtime as the norm (agile principle 8)."
    ],
    "correct": [
      0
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
      "Martin Fowler's term (2009) for Scrum events without technical practices: the code base decays and every Sprint delivers less.",
      "Following the rules of Scrum without its purpose: events held as rituals, artifacts kept for show, little inspection and adaptation.",
      "Ron Jeffries' term (2016) for Scrum used as an instrument of pressure: forecasts treated as promises, Sprint Goals imposed, overtime before every Sprint Review."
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
      "Written in February 2001 by seventeen practitioners, among them Schwaber and Sutherland.",
      "Martin Fowler's term (2009) for Scrum events without technical practices: the code base decays and every Sprint delivers less.",
      "The smallest product with which a hypothesis about value can be tested with real users.",
      "Principle that a decision is taken at the lowest level able to take it well; the higher level helps where the lower cannot, but does not take over."
    ],
    "correct": [
      3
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
      "A regular, predictable rhythm of work and events; in Scrum created by Sprints of consistent length.",
      "Martin Fowler's term (2009) for Scrum events without technical practices: the code base decays and every Sprint delivers less.",
      "Empirical (adaptive): decide on the basis of what is observed and adjust.",
      "The product grows in usable pieces, each adding to what exists."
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
      "The cycle from action to observed result to the next decision.",
      "Term from Scrum.org trainers for teams that look like Scrum from the outside but deliver no valuable, usable Increment and get no real feedback.",
      "Term from Dave West at Forrester (2011): Sprints in the middle, but analysis up front and testing and release at the end remain sequential phases."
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
      "Leadership that enables others instead of commanding them.",
      "Term from Dave West at Forrester (2011): Sprints in the middle, but analysis up front and testing and release at the end remain sequential phases.",
      "The product grows in usable pieces, each adding to what exists.",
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
      "Work in repeated cycles in which the result is revised and improved each time.",
      "Twelve principles behind the manifesto, e.g. early and continuous delivery, welcoming change, frequent delivery, working software as the measure of progress, sustainable pace, technical excellence, simplicity, self-organising teams, …",
      "A person called Product Owner who may not decide, because the real decisions are made elsewhere.",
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
      "Requirements, design and plans become clear during the work rather than being fixed in advance; the Product Backlog and Sprint Backlog are emergent.",
      "Principle that a decision is taken at the lowest level able to take it well; the higher level helps where the lower cannot, but does not take over.",
      "Ron Jeffries' term (2016) for Scrum used as an instrument of pressure: forecasts treated as promises, Sprint Goals imposed, overtime before every Sprint Review.",
      "Written in February 2001 by seventeen practitioners, among them Schwaber and Sutherland."
    ],
    "correct": [
      0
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
      "The product grows in usable pieces, each adding to what exists.",
      "The smallest product with which a hypothesis about value can be tested with real users.",
      "The cycle from action to observed result to the next decision.",
      "A pace the team can keep up indefinitely, without overtime as the norm (agile principle 8)."
    ],
    "correct": [
      2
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
      "The benefit a product creates for customers, users and the organisation.",
      "A Sprint reserved for testing, fixing and stabilising – a sign that earlier Increments were not really Done.",
      "Scrum.org's name for bending a Scrum rule so that a problem no longer hurts: «We use Scrum, but (reason), so (workaround)».",
      "A pace the team can keep up indefinitely, without overtime as the norm (agile principle 8)."
    ],
    "correct": [
      3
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
      "The benefit a product creates for customers, users and the organisation.",
      "Twelve principles behind the manifesto, e.g. early and continuous delivery, welcoming change, frequent delivery, working software as the measure of progress, sustainable pace, technical excellence, simplicity, self-organising teams, …",
      "Following the rules of Scrum without its purpose: events held as rituals, artifacts kept for show, little inspection and adaptation.",
      "A framework provides structure and leaves the practices open; a methodology prescribes them."
    ],
    "correct": [
      0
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
      "Umbrella term for ways of working based on the values and principles of the … Manifesto (2001); not a method itself.",
      "Using velocity to compare teams or judge performance.",
      "The smallest product with which a hypothesis about value can be tested with real users.",
      "A framework provides structure and leaves the practices open; a methodology prescribes them."
    ],
    "correct": [
      2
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
      "Term from Scrum.org trainers for teams that look like Scrum from the outside but deliver no valuable, usable Increment and get no real feedback.",
      "The smallest product with which a hypothesis about value can be tested with real users.",
      "A small, inexpensive trial whose failure teaches something without causing serious damage.",
      "Term from Dave West at Forrester (2011): Sprints in the middle, but analysis up front and testing and release at the end remain sequential phases."
    ],
    "correct": [
      2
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
      "Leadership that enables others instead of commanding them.",
      "A small waterfall inside every Sprint: analysis, then coding, then testing crammed into the last days; items end «done except testing».",
      "Principle that a decision is taken at the lowest level able to take it well; the higher level helps where the lower cannot, but does not take over.",
      "A Sprint reserved for testing, fixing and stabilising – a sign that earlier Increments were not really Done."
    ],
    "correct": [
      0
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
      "Leadership that enables others instead of commanding them.",
      "Empirical (adaptive): decide on the basis of what is observed and adjust.",
      "A framework provides structure and leaves the practices open; a methodology prescribes them.",
      "A small waterfall inside every Sprint: analysis, then coding, then testing crammed into the last days; items end «done except testing»."
    ],
    "correct": [
      2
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
      "Term from Scrum.org trainers for teams that look like Scrum from the outside but deliver no valuable, usable Increment and get no real feedback.",
      "Written in February 2001 by seventeen practitioners, among them Schwaber and Sutherland.",
      "Following the rules of Scrum without its purpose: events held as rituals, artifacts kept for show, little inspection and adaptation.",
      "A framework provides structure and leaves the practices open; a methodology prescribes them."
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
      "The cycle from action to observed result to the next decision.",
      "Empirical (adaptive): decide on the basis of what is observed and adjust.",
      "Leadership that enables others instead of commanding them.",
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
    "area": "Empiricism",
    "type": "single",
    "text": "Which statement best describes «ScrumBut»?",
    "options": [
      "Martin Fowler's term (2009) for Scrum events without technical practices: the code base decays and every Sprint delivers less.",
      "A small waterfall inside every Sprint: analysis, then coding, then testing crammed into the last days; items end «done except testing».",
      "Scrum.org's name for bending a Scrum rule so that a problem no longer hurts: «We use Scrum, but (reason), so (workaround)».",
      "Work in repeated cycles in which the result is revised and improved each time."
    ],
    "correct": [
      2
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
      "A Sprint reserved for testing, fixing and stabilising – a sign that earlier Increments were not really Done.",
      "A regular, predictable rhythm of work and events; in Scrum created by Sprints of consistent length.",
      "Ron Jeffries' term (2016) for Scrum used as an instrument of pressure: forecasts treated as promises, Sprint Goals imposed, overtime before every Sprint Review.",
      "Term from Dave West at Forrester (2011): Sprints in the middle, but analysis up front and testing and release at the end remain sequential phases."
    ],
    "correct": [
      2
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
      "Martin Fowler's term (2009) for Scrum events without technical practices: the code base decays and every Sprint delivers less.",
      "Copying the visible rituals of agile work without understanding their purpose – after Feynman's «cargo cult science»",
      "A Daily Scrum turned into a report to the Scrum Master or a manager instead of the Developers' planning event for the Sprint Goal.",
      "Ron Jeffries' term (2016) for Scrum used as an instrument of pressure: forecasts treated as promises, Sprint Goals imposed, overtime before every Sprint Review."
    ],
    "correct": [
      0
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
      "Term from Dave West at Forrester (2011): Sprints in the middle, but analysis up front and testing and release at the end remain sequential phases.",
      "A small, inexpensive trial whose failure teaches something without causing serious damage.",
      "Leadership that enables others instead of commanding them.",
      "Umbrella term for ways of working based on the values and principles of the … Manifesto (2001); not a method itself."
    ],
    "correct": [
      0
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
      "A regular, predictable rhythm of work and events; in Scrum created by Sprints of consistent length.",
      "A small waterfall inside every Sprint: analysis, then coding, then testing crammed into the last days; items end «done except testing».",
      "Copying the visible rituals of agile work without understanding their purpose – after Feynman's «cargo cult science»",
      "Ron Jeffries' term (2016) for Scrum used as an instrument of pressure: forecasts treated as promises, Sprint Goals imposed, overtime before every Sprint Review."
    ],
    "correct": [
      1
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
      "John Cutler's term (2016) for an organisation that measures success by features shipped, not by the value they create.",
      "Ron Jeffries' term (2016) for Scrum used as an instrument of pressure: forecasts treated as promises, Sprint Goals imposed, overtime before every Sprint Review.",
      "Copying the visible rituals of agile work without understanding their purpose – after Feynman's «cargo cult science»",
      "Term from Scrum.org trainers for teams that look like Scrum from the outside but deliver no valuable, usable Increment and get no real feedback."
    ],
    "correct": [
      2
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
      "Scrum.org's name for bending a Scrum rule so that a problem no longer hurts: «We use Scrum, but (reason), so (workaround)».",
      "The cycle from action to observed result to the next decision.",
      "Work in repeated cycles in which the result is revised and improved each time."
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
      "Following the rules of Scrum without its purpose: events held as rituals, artifacts kept for show, little inspection and adaptation.",
      "A Sprint reserved for testing, fixing and stabilising – a sign that earlier Increments were not really Done.",
      "Sequential phases – requirements, design, build, test, operation – each finished before the next starts; feedback from users comes late.",
      "The product grows in usable pieces, each adding to what exists."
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
      "Twelve principles behind the manifesto, e.g. early and continuous delivery, welcoming change, frequent delivery, working software as the measure of progress, sustainable pace, technical excellence, simplicity, self-organising teams, …",
      "Umbrella term for ways of working based on the values and principles of the … Manifesto (2001); not a method itself.",
      "The product grows in usable pieces, each adding to what exists."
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
      "Using velocity to compare teams or judge performance.",
      "Term from Dave West at Forrester (2011): Sprints in the middle, but analysis up front and testing and release at the end remain sequential phases.",
      "Requirements, design and plans become clear during the work rather than being fixed in advance; the Product Backlog and Sprint Backlog are emergent.",
      "Umbrella term for ways of working based on the values and principles of the … Manifesto (2001); not a method itself."
    ],
    "correct": [
      0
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
      "A person called Product Owner who may not decide, because the real decisions are made elsewhere.",
      "Term from Scrum.org trainers for teams that look like Scrum from the outside but deliver no valuable, usable Increment and get no real feedback.",
      "The cycle from action to observed result to the next decision.",
      "Work in repeated cycles in which the result is revised and improved each time."
    ],
    "correct": [
      0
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
      "A lightweight framework that helps people, teams and organisations generate value through adaptive solutions for complex problems.",
      "The team and its stakeholders are open about the work and its challenges.",
      "Pillar of empiricism: the process and the work are visible to those doing it and those receiving it.",
      "The team commits to achieving its goals and to supporting each other – not to finishing every selected item."
    ],
    "correct": [
      0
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
      "The definition of Scrum by Ken Schwaber and Jeff Sutherland; current version November 2020, freely available under CC BY-SA 4.0.",
      "The team and its stakeholders are open about the work and its challenges.",
      "Knowledge comes from experience; decisions are based on what is observed.",
      "Reduces waste and focuses on the essentials; the second foundation of Scrum."
    ],
    "correct": [
      0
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
      "Scrum Teams decide internally who does what, when and how (2020 Guide; earlier «self-organising»).",
      "The team and its stakeholders are open about the work and its challenges.",
      "A lightweight framework that helps people, teams and organisations generate value through adaptive solutions for complex problems.",
      "Work in which more is unknown than known and cause and effect become clear only afterwards – the domain Scrum is made for."
    ],
    "correct": [
      3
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
      "Work in which more is unknown than known and cause and effect become clear only afterwards – the domain Scrum is made for.",
      "Reduces waste and focuses on the essentials; the second foundation of Scrum.",
      "The team has the … to do the right thing and work on tough problems."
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
      "A lightweight framework that helps people, teams and organisations generate value through adaptive solutions for complex problems.",
      "The team's primary … is the work of the Sprint.",
      "Reduces waste and focuses on the essentials; the second foundation of Scrum.",
      "Knowledge comes from experience; decisions are based on what is observed."
    ],
    "correct": [
      2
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
      "Scrum Teams decide internally who does what, when and how (2020 Guide; earlier «self-organising»).",
      "Pillar of empiricism: the process and the work are visible to those doing it and those receiving it.",
      "A lightweight framework that helps people, teams and organisations generate value through adaptive solutions for complex problems.",
      "The team has the … to do the right thing and work on tough problems."
    ],
    "correct": [
      1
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
      "The team has the … to do the right thing and work on tough problems.",
      "The team commits to achieving its goals and to supporting each other – not to finishing every selected item.",
      "Pillar of empiricism: if something deviates beyond acceptable limits, the process or product is adjusted as soon as possible.",
      "Pillar of empiricism: artifacts and progress toward agreed goals are inspected frequently and diligently."
    ],
    "correct": [
      3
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
      "Pillar of empiricism: if something deviates beyond acceptable limits, the process or product is adjusted as soon as possible.",
      "Reduces waste and focuses on the essentials; the second foundation of Scrum.",
      "Commitment, focus, openness, respect and courage; living them makes the pillars of empiricism work."
    ],
    "correct": [
      1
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
      "Commitment, focus, openness, respect and courage; living them makes the pillars of empiricism work.",
      "Team members … each other as capable, independent people and are respected as such.",
      "Scrum Teams decide internally who does what, when and how (2020 Guide; earlier «self-organising»).",
      "The team and its stakeholders are open about the work and its challenges."
    ],
    "correct": [
      0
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
      "The team and its stakeholders are open about the work and its challenges.",
      "Pillar of empiricism: if something deviates beyond acceptable limits, the process or product is adjusted as soon as possible.",
      "The team commits to achieving its goals and to supporting each other – not to finishing every selected item.",
      "Pillar of empiricism: artifacts and progress toward agreed goals are inspected frequently and diligently."
    ],
    "correct": [
      2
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
      "Scrum Teams decide internally who does what, when and how (2020 Guide; earlier «self-organising»).",
      "Pillar of empiricism: if something deviates beyond acceptable limits, the process or product is adjusted as soon as possible.",
      "The team commits to achieving its goals and to supporting each other – not to finishing every selected item.",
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
      "The team's primary … is the work of the Sprint.",
      "Pillar of empiricism: artifacts and progress toward agreed goals are inspected frequently and diligently.",
      "Pillar of empiricism: if something deviates beyond acceptable limits, the process or product is adjusted as soon as possible."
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
      "The team commits to achieving its goals and to supporting each other – not to finishing every selected item.",
      "A lightweight framework that helps people, teams and organisations generate value through adaptive solutions for complex problems.",
      "Knowledge comes from experience; decisions are based on what is observed.",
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
      "The team has the … to do the right thing and work on tough problems.",
      "The team and its stakeholders are open about the work and its challenges.",
      "Pillar of empiricism: artifacts and progress toward agreed goals are inspected frequently and diligently.",
      "Reduces waste and focuses on the essentials; the second foundation of Scrum."
    ],
    "correct": [
      0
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
      "Pillar of empiricism: the process and the work are visible to those doing it and those receiving it.",
      "Scrum Teams decide internally who does what, when and how (2020 Guide; earlier «self-organising»).",
      "Commitment, focus, openness, respect and courage; living them makes the pillars of empiricism work.",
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
    "area": "Scrum Team",
    "type": "single",
    "text": "Which statement best describes «Scrum Team»?",
    "options": [
      "The 2020 Guide speaks of accountabilities (Developers, Product Owner, Scrum Master) instead of roles.",
      "One Scrum Master, one Product Owner and Developers; no sub-teams, no hierarchy; cross-functional, self-managing, typically 10 or fewer people.",
      "A model of eight stances a Scrum Master switches between: servant leader, facilitator, coach, teacher, mentor, manager, impediment remover, change agent (Barry Overeem, 2016).",
      "Anything that blocks the team's progress and that it cannot resolve on its own; the Scrum Master causes its removal."
    ],
    "correct": [
      1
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
      "Listening at level 2 (fully on the speaker) or level 3 (also tone, emotion, the unsaid) instead of level 1 (own thoughts and judgements).",
      "The shared belief of a team that ideas, questions and mistakes can be raised without punishment or embarrassment; a precondition for empiricism.",
      "The team has all the skills necessary to create value each Sprint.",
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
    "area": "Scrum Team",
    "type": "single",
    "text": "Which statement best describes «Developers (accountability)»?",
    "options": [
      "Everyone in the Scrum Team who creates any aspect of a usable Increment; accountable for the Sprint Backlog, the Definition of Done, daily adaptation and holding each other accountable.",
      "The team has all the skills necessary to create value each Sprint.",
      "The shared belief of a team that ideas, questions and mistakes can be raised without punishment or embarrassment; a precondition for empiricism.",
      "Anything that blocks the team's progress and that it cannot resolve on its own; the Scrum Master causes its removal."
    ],
    "correct": [
      0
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
      "Listening at level 2 (fully on the speaker) or level 3 (also tone, emotion, the unsaid) instead of level 1 (own thoughts and judgements).",
      "Participatory, healthy, transparency, process, purposeful – five principles from Scrum.org that complement the Scrum Values.",
      "Deep expertise in one area plus enough knowledge in neighbouring areas to help there.",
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
    "area": "Scrum Team",
    "type": "single",
    "text": "Which statement best describes «Scrum Master (accountability)»?",
    "options": [
      "The team has all the skills necessary to create value each Sprint.",
      "Deep expertise in one area plus enough knowledge in neighbouring areas to help there.",
      "Liberating Structure: think alone, then in pairs, then in fours, then share with all; everyone takes part, the group owns the result.",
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
    "area": "Self-Managing Teams",
    "type": "single",
    "text": "Which statement best describes «Cross-functional»?",
    "options": [
      "The team has all the skills necessary to create value each Sprint.",
      "Helping a group reach its goal by designing and guiding the conversation without deciding the content.",
      "Accountable for maximising the value of the product and for effective Product Backlog management; one person, not a committee.",
      "Liberating Structure: think alone, then in pairs, then in fours, then share with all; everyone takes part, the group owns the result."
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
      "Typically 10 or fewer people; a team that grows too large reorganises into several Scrum Teams on the same product.",
      "A model of eight stances a Scrum Master switches between: servant leader, facilitator, coach, teacher, mentor, manager, impediment remover, change agent (Barry Overeem, 2016).",
      "The team has all the skills necessary to create value each Sprint.",
      "The 2020 Guide speaks of accountabilities (Developers, Product Owner, Scrum Master) instead of roles."
    ],
    "correct": [
      0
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
      "Deep expertise in one area plus enough knowledge in neighbouring areas to help there.",
      "Anything that blocks the team's progress and that it cannot resolve on its own; the Scrum Master causes its removal.",
      "Scrum.org's eight choices for a Scrum Master: teacher, mentor, coach, facilitator, uphold Scrum, take action, actively do nothing, point north.",
      "Helping a group reach its goal by designing and guiding the conversation without deciding the content."
    ],
    "correct": [
      1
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
      "Anything that blocks the team's progress and that it cannot resolve on its own; the Scrum Master causes its removal.",
      "The shared belief of a team that ideas, questions and mistakes can be raised without punishment or embarrassment; a precondition for empiricism.",
      "Helping a group reach its goal by designing and guiding the conversation without deciding the content.",
      "Deep expertise in one area plus enough knowledge in neighbouring areas to help there."
    ],
    "correct": [
      2
    ],
    "explanation": "Facilitation: Helping a group reach its goal by designing and guiding the conversation without deciding the content.",
    "section": "Refresher: Facilitation"
  },
  {
    "id": 1056,
    "area": "Facilitation",
    "type": "single",
    "text": "Which statement best describes «1-2-4-All»?",
    "options": [
      "Listening at level 2 (fully on the speaker) or level 3 (also tone, emotion, the unsaid) instead of level 1 (own thoughts and judgements).",
      "Deep expertise in one area plus enough knowledge in neighbouring areas to help there.",
      "Helping people find their own answers through questions; the coach stays neutral.",
      "Liberating Structure: think alone, then in pairs, then in fours, then share with all; everyone takes part, the group owns the result."
    ],
    "correct": [
      3
    ],
    "explanation": "1-2-4-All: Liberating Structure: think alone, then in pairs, then in fours, then share with all; everyone takes part, the group owns the result.",
    "section": "Refresher: 1-2-4-All"
  },
  {
    "id": 1057,
    "area": "Coaching",
    "type": "single",
    "text": "Which statement best describes «Active listening»?",
    "options": [
      "Typically 10 or fewer people; a team that grows too large reorganises into several Scrum Teams on the same product.",
      "Listening at level 2 (fully on the speaker) or level 3 (also tone, emotion, the unsaid) instead of level 1 (own thoughts and judgements).",
      "The 2020 Guide speaks of accountabilities (Developers, Product Owner, Scrum Master) instead of roles.",
      "One Scrum Master, one Product Owner and Developers; no sub-teams, no hierarchy; cross-functional, self-managing, typically 10 or fewer people."
    ],
    "correct": [
      1
    ],
    "explanation": "Active listening: Listening at level 2 (fully on the speaker) or level 3 (also tone, emotion, the unsaid) instead of level 1 (own thoughts and judgements).",
    "section": "Refresher: Active listening"
  },
  {
    "id": 1058,
    "area": "Self-Managing Teams",
    "type": "single",
    "text": "Which statement best describes «Psychological safety»?",
    "options": [
      "Helping a group reach its goal by designing and guiding the conversation without deciding the content.",
      "Accountable for establishing Scrum as defined in the Scrum Guide and for the Scrum Team's effectiveness; serves the team, the Product Owner and the organisation.",
      "The shared belief of a team that ideas, questions and mistakes can be raised without punishment or embarrassment; a precondition for empiricism.",
      "The team has all the skills necessary to create value each Sprint."
    ],
    "correct": [
      2
    ],
    "explanation": "Psychological safety: The shared belief of a team that ideas, questions and mistakes can be raised without punishment or embarrassment; a precondition for empiricism.",
    "section": "Refresher: Psychological safety"
  },
  {
    "id": 1059,
    "area": "Facilitation",
    "type": "single",
    "text": "Which statement best describes «Facilitation principles»?",
    "options": [
      "A model of eight stances a Scrum Master switches between: servant leader, facilitator, coach, teacher, mentor, manager, impediment remover, change agent (Barry Overeem, 2016).",
      "Liberating Structure: think alone, then in pairs, then in fours, then share with all; everyone takes part, the group owns the result.",
      "Accountable for maximising the value of the product and for effective Product Backlog management; one person, not a committee.",
      "Participatory, healthy, transparency, process, purposeful – five principles from Scrum.org that complement the Scrum Values."
    ],
    "correct": [
      3
    ],
    "explanation": "Facilitation principles: Participatory, healthy, transparency, process, purposeful – five principles from Scrum.org that complement the Scrum Values.",
    "section": "Refresher: Facilitation principles"
  },
  {
    "id": 1060,
    "area": "Coaching",
    "type": "single",
    "text": "Which statement best describes «Coaching»?",
    "options": [
      "Anything that blocks the team's progress and that it cannot resolve on its own; the Scrum Master causes its removal.",
      "Helping people find their own answers through questions; the coach stays neutral.",
      "The 2020 Guide speaks of accountabilities (Developers, Product Owner, Scrum Master) instead of roles.",
      "The shared belief of a team that ideas, questions and mistakes can be raised without punishment or embarrassment; a precondition for empiricism."
    ],
    "correct": [
      1
    ],
    "explanation": "Coaching: Helping people find their own answers through questions; the coach stays neutral. Differs from teaching (giving knowledge) and mentoring (sharing own experience and advice).",
    "section": "Refresher: Coaching"
  },
  {
    "id": 1061,
    "area": "Coaching",
    "type": "single",
    "text": "Which statement best describes «Scrum Master stances»?",
    "options": [
      "A model of eight stances a Scrum Master switches between: servant leader, facilitator, coach, teacher, mentor, manager, impediment remover, change agent (Barry Overeem, 2016).",
      "Everyone in the Scrum Team who creates any aspect of a usable Increment; accountable for the Sprint Backlog, the Definition of Done, daily adaptation and holding each other accountable.",
      "Anything that blocks the team's progress and that it cannot resolve on its own; the Scrum Master causes its removal.",
      "The 2020 Guide speaks of accountabilities (Developers, Product Owner, Scrum Master) instead of roles."
    ],
    "correct": [
      0
    ],
    "explanation": "Scrum Master stances: A model of eight stances a Scrum Master switches between: servant leader, facilitator, coach, teacher, mentor, manager, impediment remover, change agent (Barry Overeem, 2016).",
    "section": "Refresher: Scrum Master stances"
  },
  {
    "id": 1062,
    "area": "Coaching",
    "type": "single",
    "text": "Which statement best describes «Scrum Master skill wheel»?",
    "options": [
      "Typically 10 or fewer people; a team that grows too large reorganises into several Scrum Teams on the same product.",
      "Participatory, healthy, transparency, process, purposeful – five principles from Scrum.org that complement the Scrum Values.",
      "Scrum.org's eight choices for a Scrum Master: teacher, mentor, coach, facilitator, uphold Scrum, take action, actively do nothing, point north.",
      "Everyone in the Scrum Team who creates any aspect of a usable Increment; accountable for the Sprint Backlog, the Definition of Done, daily adaptation and holding each other accountable."
    ],
    "correct": [
      2
    ],
    "explanation": "Scrum Master skill wheel: Scrum.org's eight choices for a Scrum Master: teacher, mentor, coach, facilitator, uphold Scrum, take action, actively do nothing, point north.",
    "section": "Refresher: Scrum Master skill wheel"
  },
  {
    "id": 1063,
    "area": "Self-Managing Teams",
    "type": "single",
    "text": "Which statement best describes «T-shaped skills»?",
    "options": [
      "The team has all the skills necessary to create value each Sprint.",
      "The shared belief of a team that ideas, questions and mistakes can be raised without punishment or embarrassment; a precondition for empiricism.",
      "Deep expertise in one area plus enough knowledge in neighbouring areas to help there.",
      "Helping people find their own answers through questions; the coach stays neutral."
    ],
    "correct": [
      2
    ],
    "explanation": "T-shaped skills: Deep expertise in one area plus enough knowledge in neighbouring areas to help there.",
    "section": "Refresher: T-shaped skills"
  },
  {
    "id": 1064,
    "area": "Events",
    "type": "single",
    "text": "Which statement best describes «Sprint»?",
    "options": [
      "Ongoing activity of breaking down and adding detail to Product Backlog items; the Developers size the items.",
      "Fixed-length event of one month or less that contains all other events; a new … starts immediately after the previous one.",
      "The long-term destination of a product; Product Goals are the measurable stepping stones toward it.",
      "A pace the team can keep up indefinitely, without overtime as the norm (agile principle 8)."
    ],
    "correct": [
      1
    ],
    "explanation": "Sprint: Fixed-length event of one month or less that contains all other events; a new Sprint starts immediately after the previous one.",
    "section": "Refresher: Sprint"
  },
  {
    "id": 1065,
    "area": "Events",
    "type": "single",
    "text": "Which statement best describes «Timebox»?",
    "options": [
      "A maximum duration for an event; the Guide's timeboxes apply to a one-month Sprint and are usually shorter for shorter Sprints.",
      "15-minute event for the Developers to inspect progress toward the Sprint Goal and adapt the Sprint Backlog; same time and place every working day.",
      "Starts the Sprint; answers why the Sprint is valuable, what can be Done and how; at most 8 hours for a one-month Sprint.",
      "Ongoing activity of breaking down and adding detail to Product Backlog items; the Developers size the items."
    ],
    "correct": [
      0
    ],
    "explanation": "Timebox: A maximum duration for an event; the Guide's timeboxes apply to a one-month Sprint and are usually shorter for shorter Sprints.",
    "section": "Refresher: Timebox"
  },
  {
    "id": 1066,
    "area": "Events",
    "type": "single",
    "text": "Which statement best describes «Sprint cancellation»?",
    "options": [
      "A maximum duration for an event; the Guide's timeboxes apply to a one-month Sprint and are usually shorter for shorter Sprints.",
      "Starts the Sprint; answers why the Sprint is valuable, what can be Done and how; at most 8 hours for a one-month Sprint.",
      "A Sprint may be cancelled if the Sprint Goal becomes obsolete; only the Product Owner has the authority.",
      "Working session in which the Scrum Team and key stakeholders inspect the outcome of the Sprint and decide on adaptations; at most 4 hours for a one-month Sprint."
    ],
    "correct": [
      2
    ],
    "explanation": "Sprint cancellation: A Sprint may be cancelled if the Sprint Goal becomes obsolete; only the Product Owner has the authority.",
    "section": "Refresher: Sprint cancellation"
  },
  {
    "id": 1067,
    "area": "Events",
    "type": "single",
    "text": "Which statement best describes «Sprint Planning»?",
    "options": [
      "Plans ways to increase quality and effectiveness; concludes the Sprint; at most 3 hours for a one-month Sprint.",
      "Starts the Sprint; answers why the Sprint is valuable, what can be Done and how; at most 8 hours for a one-month Sprint.",
      "A maximum duration for an event; the Guide's timeboxes apply to a one-month Sprint and are usually shorter for shorter Sprints.",
      "Ongoing activity of breaking down and adding detail to Product Backlog items; the Developers size the items."
    ],
    "correct": [
      1
    ],
    "explanation": "Sprint Planning: Starts the Sprint; answers why the Sprint is valuable, what can be Done and how; at most 8 hours for a one-month Sprint.",
    "section": "Refresher: Sprint Planning"
  },
  {
    "id": 1068,
    "area": "Events",
    "type": "single",
    "text": "Which statement best describes «Daily Scrum»?",
    "options": [
      "A maximum duration for an event; the Guide's timeboxes apply to a one-month Sprint and are usually shorter for shorter Sprints.",
      "Ongoing activity of breaking down and adding detail to Product Backlog items; the Developers size the items.",
      "15-minute event for the Developers to inspect progress toward the Sprint Goal and adapt the Sprint Backlog; same time and place every working day.",
      "Fixed-length event of one month or less that contains all other events; a new … starts immediately after the previous one."
    ],
    "correct": [
      2
    ],
    "explanation": "Daily Scrum: 15-minute event for the Developers to inspect progress toward the Sprint Goal and adapt the Sprint Backlog; same time and place every working day.",
    "section": "Refresher: Daily Scrum"
  },
  {
    "id": 1069,
    "area": "Events",
    "type": "single",
    "text": "Which statement best describes «Sprint Review»?",
    "options": [
      "15-minute event for the Developers to inspect progress toward the Sprint Goal and adapt the Sprint Backlog; same time and place every working day.",
      "Working session in which the Scrum Team and key stakeholders inspect the outcome of the Sprint and decide on adaptations; at most 4 hours for a one-month Sprint.",
      "The single objective for the Sprint and the commitment of the Sprint Backlog; created in Sprint Planning, flexible in the exact work.",
      "A Sprint may be cancelled if the Sprint Goal becomes obsolete; only the Product Owner has the authority."
    ],
    "correct": [
      1
    ],
    "explanation": "Sprint Review: Working session in which the Scrum Team and key stakeholders inspect the outcome of the Sprint and decide on adaptations; at most 4 hours for a one-month Sprint.",
    "section": "Refresher: Sprint Review"
  },
  {
    "id": 1070,
    "area": "Events",
    "type": "single",
    "text": "Which statement best describes «Sprint Retrospective»?",
    "options": [
      "15-minute event for the Developers to inspect progress toward the Sprint Goal and adapt the Sprint Backlog; same time and place every working day.",
      "Plans ways to increase quality and effectiveness; concludes the Sprint; at most 3 hours for a one-month Sprint.",
      "Ongoing activity of breaking down and adding detail to Product Backlog items; the Developers size the items.",
      "A Sprint may be cancelled if the Sprint Goal becomes obsolete; only the Product Owner has the authority."
    ],
    "correct": [
      1
    ],
    "explanation": "Sprint Retrospective: Plans ways to increase quality and effectiveness; concludes the Sprint; at most 3 hours for a one-month Sprint.",
    "section": "Refresher: Sprint Retrospective"
  },
  {
    "id": 1071,
    "area": "Product Backlog Management",
    "type": "single",
    "text": "Which statement best describes «Product Backlog refinement»?",
    "options": [
      "Plans ways to increase quality and effectiveness; concludes the Sprint; at most 3 hours for a one-month Sprint.",
      "15-minute event for the Developers to inspect progress toward the Sprint Goal and adapt the Sprint Backlog; same time and place every working day.",
      "A maximum duration for an event; the Guide's timeboxes apply to a one-month Sprint and are usually shorter for shorter Sprints.",
      "Ongoing activity of breaking down and adding detail to Product Backlog items; the Developers size the items."
    ],
    "correct": [
      3
    ],
    "explanation": "Product Backlog refinement: Ongoing activity of breaking down and adding detail to Product Backlog items; the Developers size the items.",
    "section": "Refresher: Product Backlog refinement"
  },
  {
    "id": 1072,
    "area": "Artifacts",
    "type": "single",
    "text": "Which statement best describes «Sprint Goal»?",
    "options": [
      "Starts the Sprint; answers why the Sprint is valuable, what can be Done and how; at most 8 hours for a one-month Sprint.",
      "Plans ways to increase quality and effectiveness; concludes the Sprint; at most 3 hours for a one-month Sprint.",
      "The single objective for the Sprint and the commitment of the Sprint Backlog; created in Sprint Planning, flexible in the exact work.",
      "Ongoing activity of breaking down and adding detail to Product Backlog items; the Developers size the items."
    ],
    "correct": [
      2
    ],
    "explanation": "Sprint Goal: The single objective for the Sprint and the commitment of the Sprint Backlog; created in Sprint Planning, flexible in the exact work.",
    "section": "Refresher: Sprint Goal"
  },
  {
    "id": 1073,
    "area": "Artifacts",
    "type": "single",
    "text": "Which statement best describes «Product Backlog»?",
    "options": [
      "Items that can be Done within one Sprint are deemed ready for Sprint Planning; a «Definition of Ready» is a team practice, not part of Scrum.",
      "An emergent, ordered list of what is needed to improve the product; the single source of work for the Scrum Team.",
      "The future cost of shortcuts; slows change and reduces transparency.",
      "Commitment of the Increment: a formal description of the quality the Increment must meet; work that does not meet it is not part of the Increment."
    ],
    "correct": [
      1
    ],
    "explanation": "Product Backlog: An emergent, ordered list of what is needed to improve the product; the single source of work for the Scrum Team.",
    "section": "Refresher: Product Backlog"
  },
  {
    "id": 1074,
    "area": "Artifacts",
    "type": "single",
    "text": "Which statement best describes «Product Goal»?",
    "options": [
      "An entry of the Product Backlog; Scrum prescribes no format; common attributes are description, order and size.",
      "Commitment of the Increment: a formal description of the quality the Increment must meet; work that does not meet it is not part of the Increment.",
      "The future cost of shortcuts; slows change and reduces transparency.",
      "Commitment of the Product Backlog: a future state of the product; fulfilled or abandoned before the next one is taken on."
    ],
    "correct": [
      3
    ],
    "explanation": "Product Goal: Commitment of the Product Backlog: a future state of the product; fulfilled or abandoned before the next one is taken on.",
    "section": "Refresher: Product Goal"
  },
  {
    "id": 1075,
    "area": "Artifacts",
    "type": "single",
    "text": "Which statement best describes «Product Backlog item»?",
    "options": [
      "Items that can be Done within one Sprint are deemed ready for Sprint Planning; a «Definition of Ready» is a team practice, not part of Scrum.",
      "The future cost of shortcuts; slows change and reduces transparency.",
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
    "id": 1076,
    "area": "Product Backlog Management",
    "type": "single",
    "text": "Which statement best describes «Ordering»?",
    "options": [
      "Work that does not meet the Definition of Done; it cannot be released or presented and returns to the Product Backlog.",
      "The future cost of shortcuts; slows change and reduces transparency.",
      "The Product Owner orders the Product Backlog – one item first, one second – based on value, risk, dependencies and learning.",
      "Commitment of the Increment: a formal description of the quality the Increment must meet; work that does not meet it is not part of the Increment."
    ],
    "correct": [
      2
    ],
    "explanation": "Ordering: The Product Owner orders the Product Backlog – one item first, one second – based on value, risk, dependencies and learning.",
    "section": "Refresher: Ordering"
  },
  {
    "id": 1077,
    "area": "Artifacts",
    "type": "single",
    "text": "Which statement best describes «Sprint Backlog»?",
    "options": [
      "The Product Owner orders the Product Backlog – one item first, one second – based on value, risk, dependencies and learning.",
      "Sprint Goal (why) + selected Product Backlog items (what) + actionable plan (how); by and for the Developers, updated throughout the Sprint.",
      "Commitment of the Product Backlog: a future state of the product; fulfilled or abandoned before the next one is taken on.",
      "An emergent, ordered list of what is needed to improve the product; the single source of work for the Scrum Team."
    ],
    "correct": [
      1
    ],
    "explanation": "Sprint Backlog: Sprint Goal (why) + selected Product Backlog items (what) + actionable plan (how); by and for the Developers, updated throughout the Sprint.",
    "section": "Refresher: Sprint Backlog"
  },
  {
    "id": 1078,
    "area": "Artifacts",
    "type": "single",
    "text": "Which statement best describes «Increment»?",
    "options": [
      "Items that can be Done within one Sprint are deemed ready for Sprint Planning; a «Definition of Ready» is a team practice, not part of Scrum.",
      "Sprint Goal (why) + selected Product Backlog items (what) + actionable plan (how); by and for the Developers, updated throughout the Sprint.",
      "Commitment of the Product Backlog: a future state of the product; fulfilled or abandoned before the next one is taken on.",
      "A concrete stepping stone toward the Product Goal; additive, thoroughly verified, usable; several may be created per Sprint."
    ],
    "correct": [
      3
    ],
    "explanation": "Increment: A concrete stepping stone toward the Product Goal; additive, thoroughly verified, usable; several may be created per Sprint.",
    "section": "Refresher: Increment"
  },
  {
    "id": 1079,
    "area": "Done",
    "type": "single",
    "text": "Which statement best describes «Definition of Done»?",
    "options": [
      "An emergent, ordered list of what is needed to improve the product; the single source of work for the Scrum Team.",
      "Items that can be Done within one Sprint are deemed ready for Sprint Planning; a «Definition of Ready» is a team practice, not part of Scrum.",
      "A concrete stepping stone toward the Product Goal; additive, thoroughly verified, usable; several may be created per Sprint.",
      "Commitment of the Increment: a formal description of the quality the Increment must meet; work that does not meet it is not part of the Increment."
    ],
    "correct": [
      3
    ],
    "explanation": "Definition of Done: Commitment of the Increment: a formal description of the quality the Increment must meet; work that does not meet it is not part of the Increment.",
    "section": "Refresher: Definition of Done"
  },
  {
    "id": 1080,
    "area": "Done",
    "type": "single",
    "text": "Which statement best describes «Undone work»?",
    "options": [
      "Items that can be Done within one Sprint are deemed ready for Sprint Planning; a «Definition of Ready» is a team practice, not part of Scrum.",
      "Commitment of the Increment: a formal description of the quality the Increment must meet; work that does not meet it is not part of the Increment.",
      "Sprint Goal (why) + selected Product Backlog items (what) + actionable plan (how); by and for the Developers, updated throughout the Sprint.",
      "Work that does not meet the Definition of Done; it cannot be released or presented and returns to the Product Backlog."
    ],
    "correct": [
      3
    ],
    "explanation": "Undone work: Work that does not meet the Definition of Done; it cannot be released or presented and returns to the Product Backlog.",
    "section": "Refresher: Undone work"
  },
  {
    "id": 1081,
    "area": "Product Backlog Management",
    "type": "single",
    "text": "Which statement best describes «Ready for selection»?",
    "options": [
      "Sprint Goal (why) + selected Product Backlog items (what) + actionable plan (how); by and for the Developers, updated throughout the Sprint.",
      "Work that does not meet the Definition of Done; it cannot be released or presented and returns to the Product Backlog.",
      "Items that can be Done within one Sprint are deemed ready for Sprint Planning; a «Definition of Ready» is a team practice, not part of Scrum.",
      "Commitment of the Product Backlog: a future state of the product; fulfilled or abandoned before the next one is taken on."
    ],
    "correct": [
      2
    ],
    "explanation": "Ready for selection: Items that can be Done within one Sprint are deemed ready for Sprint Planning; a «Definition of Ready» is a team practice, not part of Scrum.",
    "section": "Refresher: Ready for selection"
  },
  {
    "id": 1082,
    "area": "Product Value",
    "type": "single",
    "text": "Which statement best describes «Technical debt»?",
    "options": [
      "The Product Owner orders the Product Backlog – one item first, one second – based on value, risk, dependencies and learning.",
      "Work that does not meet the Definition of Done; it cannot be released or presented and returns to the Product Backlog.",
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
    "id": 1083,
    "area": "Product Value",
    "type": "single",
    "text": "Which statement best describes «Product»?",
    "options": [
      "Uncertainty about scope and dates is largest at the start and narrows as Done Increments arrive; hence forecasts as ranges.",
      "A vehicle to deliver value with a clear boundary, known stakeholders and well-defined users or customers.",
      "An expectation based on what has already happened; in complex work never a promise.",
      "Current Value, Unrealized Value, Time-to-Market and Ability to Innovate."
    ],
    "correct": [
      1
    ],
    "explanation": "Product: A vehicle to deliver value with a clear boundary, known stakeholders and well-defined users or customers.",
    "section": "Refresher: Product"
  },
  {
    "id": 1084,
    "area": "Product Backlog Management",
    "type": "single",
    "text": "Which statement best describes «Product Vision»?",
    "options": [
      "A forecast stated as probabilities from historical data, usually by Monte Carlo simulation; expresses uncertainty honestly.",
      "A flexible picture of direction, goals and opportunities; deliberately incomplete.",
      "Optional charts of remaining or completed work over time; useful, but they do not replace empiricism.",
      "The long-term destination of a product; Product Goals are the measurable stepping stones toward it."
    ],
    "correct": [
      3
    ],
    "explanation": "Product Vision: The long-term destination of a product; Product Goals are the measurable stepping stones toward it.",
    "section": "Refresher: Product Vision"
  },
  {
    "id": 1085,
    "area": "Product Value",
    "type": "single",
    "text": "Which statement best describes «Outcome versus output»?",
    "options": [
      "Output is what the team produces; outcome is the change it causes for users and the business.",
      "Optional charts of remaining or completed work over time; useful, but they do not replace empiricism.",
      "Scrum.org framework to measure and improve value with four Key Value Areas.",
      "Uncertainty about scope and dates is largest at the start and narrows as Done Increments arrive; hence forecasts as ranges."
    ],
    "correct": [
      0
    ],
    "explanation": "Outcome versus output: Output is what the team produces; outcome is the change it causes for users and the business.",
    "section": "Refresher: Outcome versus output"
  },
  {
    "id": 1086,
    "area": "Product Value",
    "type": "single",
    "text": "Which statement best describes «Evidence-Based Management (EBM)»?",
    "options": [
      "Vision (why the product exists), value (how success is measured), validation (testing ideas early); they map to transparency, inspection and adaptation.",
      "Making an Increment available to users; possible any time the Product Owner decides; the Sprint Review is not a gate.",
      "A flexible picture of direction, goals and opportunities; deliberately incomplete.",
      "Scrum.org framework to measure and improve value with four Key Value Areas."
    ],
    "correct": [
      3
    ],
    "explanation": "Evidence-Based Management (EBM): Scrum.org framework to measure and improve value with four Key Value Areas.",
    "section": "Refresher: Evidence-Based Management (EBM)"
  },
  {
    "id": 1087,
    "area": "Product Value",
    "type": "single",
    "text": "Which statement best describes «Key Value Areas»?",
    "options": [
      "Optional charts of remaining or completed work over time; useful, but they do not replace empiricism.",
      "Anyone with an interest in the product: users, customers, management, support, compliance.",
      "Current Value, Unrealized Value, Time-to-Market and Ability to Innovate.",
      "Vision (why the product exists), value (how success is measured), validation (testing ideas early); they map to transparency, inspection and adaptation."
    ],
    "correct": [
      2
    ],
    "explanation": "Key Value Areas: Current Value, Unrealized Value, Time-to-Market and Ability to Innovate.",
    "section": "Refresher: Key Value Areas"
  },
  {
    "id": 1088,
    "area": "Product Value",
    "type": "single",
    "text": "Which statement best describes «Key Value Measure»?",
    "options": [
      "A concrete EBM measure for one Key Value Area, such as customer satisfaction, release frequency or defect trends; watched as a trend, never output like velocity.",
      "Planning a product from evidence: every Sprint adds a Done Increment and real data, and the forecast is updated at the Sprint Review; the Scrum Master helps the Product Owner establish it.",
      "An expectation based on what has already happened; in complex work never a promise.",
      "A flexible picture of direction, goals and opportunities; deliberately incomplete."
    ],
    "correct": [
      0
    ],
    "explanation": "Key Value Measure: A concrete EBM measure for one Key Value Area, such as customer satisfaction, release frequency or defect trends; watched as a trend, never output like velocity.",
    "section": "Refresher: Key Value Measure"
  },
  {
    "id": 1089,
    "area": "Product Value",
    "type": "single",
    "text": "Which statement best describes «EBM experiment loop»?",
    "options": [
      "The long-term destination of a product; Product Goals are the measurable stepping stones toward it.",
      "Current Value, Unrealized Value, Time-to-Market and Ability to Innovate.",
      "Scrum.org framework to measure and improve value with four Key Value Areas.",
      "Set a goal, form a hypothesis, run an experiment, inspect the measures, adapt goal or approach: empiricism for the whole product."
    ],
    "correct": [
      3
    ],
    "explanation": "EBM experiment loop: Set a goal, form a hypothesis, run an experiment, inspect the measures, adapt goal or approach: empiricism for the whole product.",
    "section": "Refresher: EBM experiment loop"
  },
  {
    "id": 1090,
    "area": "Product Value",
    "type": "single",
    "text": "Which statement best describes «Three Vs of the Product Owner»?",
    "options": [
      "A concrete EBM measure for one Key Value Area, such as customer satisfaction, release frequency or defect trends; watched as a trend, never output like velocity.",
      "Vision (why the product exists), value (how success is measured), validation (testing ideas early); they map to transparency, inspection and adaptation.",
      "A flexible picture of direction, goals and opportunities; deliberately incomplete.",
      "Optional practice: amount of work Done per Sprint; never a productivity measure, never comparable between teams."
    ],
    "correct": [
      1
    ],
    "explanation": "Three Vs of the Product Owner: Vision (why the product exists), value (how success is measured), validation (testing ideas early); they map to transparency, inspection and adaptation.",
    "section": "Refresher: Three Vs of the Product Owner"
  },
  {
    "id": 1091,
    "area": "Product Value",
    "type": "single",
    "text": "Which statement best describes «Satisfaction gap»?",
    "options": [
      "Uncertainty about scope and dates is largest at the start and narrows as Done Increments arrive; hence forecasts as ranges.",
      "Making an Increment available to users; possible any time the Product Owner decides; the Sprint Review is not a gate.",
      "The difference between the experience customers have and the one they want; EBM measures it as Unrealized Value.",
      "A vehicle to deliver value with a clear boundary, known stakeholders and well-defined users or customers."
    ],
    "correct": [
      2
    ],
    "explanation": "Satisfaction gap: The difference between the experience customers have and the one they want; EBM measures it as Unrealized Value.",
    "section": "Refresher: Satisfaction gap"
  },
  {
    "id": 1092,
    "area": "Stakeholders & Customers",
    "type": "single",
    "text": "Which statement best describes «Stakeholder»?",
    "options": [
      "Anyone with an interest in the product: users, customers, management, support, compliance.",
      "An expectation based on what has already happened; in complex work never a promise.",
      "A forecast stated as probabilities from historical data, usually by Monte Carlo simulation; expresses uncertainty honestly.",
      "Set a goal, form a hypothesis, run an experiment, inspect the measures, adapt goal or approach: empiricism for the whole product."
    ],
    "correct": [
      0
    ],
    "explanation": "Stakeholder: Anyone with an interest in the product: users, customers, management, support, compliance.",
    "section": "Refresher: Stakeholder"
  },
  {
    "id": 1093,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Which statement best describes «Forecast»?",
    "options": [
      "Set a goal, form a hypothesis, run an experiment, inspect the measures, adapt goal or approach: empiricism for the whole product.",
      "Vision (why the product exists), value (how success is measured), validation (testing ideas early); they map to transparency, inspection and adaptation.",
      "An expectation based on what has already happened; in complex work never a promise.",
      "Optional charts of remaining or completed work over time; useful, but they do not replace empiricism."
    ],
    "correct": [
      2
    ],
    "explanation": "Forecast: An expectation based on what has already happened; in complex work never a promise.",
    "section": "Refresher: Forecast"
  },
  {
    "id": 1094,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Which statement best describes «Empirical product planning»?",
    "options": [
      "An expectation based on what has already happened; in complex work never a promise.",
      "Set a goal, form a hypothesis, run an experiment, inspect the measures, adapt goal or approach: empiricism for the whole product.",
      "Planning a product from evidence: every Sprint adds a Done Increment and real data, and the forecast is updated at the Sprint Review; the Scrum Master helps the Product Owner establish it.",
      "Optional charts of remaining or completed work over time; useful, but they do not replace empiricism."
    ],
    "correct": [
      2
    ],
    "explanation": "Empirical product planning: Planning a product from evidence: every Sprint adds a Done Increment and real data, and the forecast is updated at the Sprint Review; the Scrum Master helps the Product Owner establish it.",
    "section": "Refresher: Empirical product planning"
  },
  {
    "id": 1095,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Which statement best describes «Cone of uncertainty»?",
    "options": [
      "Current Value, Unrealized Value, Time-to-Market and Ability to Innovate.",
      "Output is what the team produces; outcome is the change it causes for users and the business.",
      "Uncertainty about scope and dates is largest at the start and narrows as Done Increments arrive; hence forecasts as ranges.",
      "A concrete EBM measure for one Key Value Area, such as customer satisfaction, release frequency or defect trends; watched as a trend, never output like velocity."
    ],
    "correct": [
      2
    ],
    "explanation": "Cone of uncertainty: Uncertainty about scope and dates is largest at the start and narrows as Done Increments arrive; hence forecasts as ranges.",
    "section": "Refresher: Cone of uncertainty"
  },
  {
    "id": 1096,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Which statement best describes «Burn-down and burn-up chart»?",
    "options": [
      "Optional charts of remaining or completed work over time; useful, but they do not replace empiricism.",
      "Scrum.org framework to measure and improve value with four Key Value Areas.",
      "The difference between the experience customers have and the one they want; EBM measures it as Unrealized Value.",
      "Optional practice: amount of work Done per Sprint; never a productivity measure, never comparable between teams."
    ],
    "correct": [
      0
    ],
    "explanation": "Burn-down and burn-up chart: Optional charts of remaining or completed work over time; useful, but they do not replace empiricism.",
    "section": "Refresher: Burn-down and burn-up chart"
  },
  {
    "id": 1097,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Which statement best describes «Probabilistic forecast»?",
    "options": [
      "Optional charts of remaining or completed work over time; useful, but they do not replace empiricism.",
      "Scrum.org framework for 3–9 Scrum Teams on one product, with a … Integration Team; part of the SPS certification.",
      "Anyone with an interest in the product: users, customers, management, support, compliance.",
      "A forecast stated as probabilities from historical data, usually by Monte Carlo simulation; expresses uncertainty honestly."
    ],
    "correct": [
      3
    ],
    "explanation": "Probabilistic forecast: A forecast stated as probabilities from historical data, usually by Monte Carlo simulation; expresses uncertainty honestly.",
    "section": "Refresher: Probabilistic forecast"
  },
  {
    "id": 1098,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Which statement best describes «Story mapping»?",
    "options": [
      "A forecast stated as probabilities from historical data, usually by Monte Carlo simulation; expresses uncertainty honestly.",
      "Optional practice: amount of work Done per Sprint; never a productivity measure, never comparable between teams.",
      "Output is what the team produces; outcome is the change it causes for users and the business.",
      "Arranging Product Backlog items along the user's journey and slicing them into releases (Jeff Patton)."
    ],
    "correct": [
      3
    ],
    "explanation": "Story mapping: Arranging Product Backlog items along the user's journey and slicing them into releases (Jeff Patton).",
    "section": "Refresher: Story mapping"
  },
  {
    "id": 1099,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Which statement best describes «Product roadmap»?",
    "options": [
      "Arranging Product Backlog items along the user's journey and slicing them into releases (Jeff Patton).",
      "A flexible picture of direction, goals and opportunities; deliberately incomplete.",
      "Uncertainty about scope and dates is largest at the start and narrows as Done Increments arrive; hence forecasts as ranges.",
      "Making an Increment available to users; possible any time the Product Owner decides; the Sprint Review is not a gate."
    ],
    "correct": [
      1
    ],
    "explanation": "Product roadmap: A flexible picture of direction, goals and opportunities; deliberately incomplete. Used as a fixed project plan it becomes an anti-pattern.",
    "section": "Refresher: Product roadmap"
  },
  {
    "id": 1100,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Which statement best describes «Velocity»?",
    "options": [
      "Arranging Product Backlog items along the user's journey and slicing them into releases (Jeff Patton).",
      "Optional practice: amount of work Done per Sprint; never a productivity measure, never comparable between teams.",
      "Making an Increment available to users; possible any time the Product Owner decides; the Sprint Review is not a gate.",
      "Vision (why the product exists), value (how success is measured), validation (testing ideas early); they map to transparency, inspection and adaptation."
    ],
    "correct": [
      1
    ],
    "explanation": "Velocity: Optional practice: amount of work Done per Sprint; never a productivity measure, never comparable between teams.",
    "section": "Refresher: Velocity"
  },
  {
    "id": 1101,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Which statement best describes «Release»?",
    "options": [
      "An expectation based on what has already happened; in complex work never a promise.",
      "A vehicle to deliver value with a clear boundary, known stakeholders and well-defined users or customers.",
      "The difference between the experience customers have and the one they want; EBM measures it as Unrealized Value.",
      "Making an Increment available to users; possible any time the Product Owner decides; the Sprint Review is not a gate."
    ],
    "correct": [
      3
    ],
    "explanation": "Release: Making an Increment available to users; possible any time the Product Owner decides; the Sprint Review is not a gate.",
    "section": "Refresher: Release"
  },
  {
    "id": 1102,
    "area": "Scrum Team",
    "type": "single",
    "text": "Which statement best describes «Nexus»?",
    "options": [
      "Set a goal, form a hypothesis, run an experiment, inspect the measures, adapt goal or approach: empiricism for the whole product.",
      "The difference between the experience customers have and the one they want; EBM measures it as Unrealized Value.",
      "Scrum.org framework for 3–9 Scrum Teams on one product, with a … Integration Team; part of the SPS certification.",
      "A concrete EBM measure for one Key Value Area, such as customer satisfaction, release frequency or defect trends; watched as a trend, never output like velocity."
    ],
    "correct": [
      2
    ],
    "explanation": "Nexus: Scrum.org framework for 3–9 Scrum Teams on one product, with a Nexus Integration Team; part of the SPS certification.",
    "section": "Refresher: Nexus"
  },
  {
    "id": 1103,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Which statement best describes «Cumulative flow diagram (CFD)»?",
    "options": [
      "Stacked bands of items per state over time; shows WIP, approximate cycle time, throughput and bottlenecks.",
      "Knowledge comes from experience; decisions are based on what is observed.",
      "A Daily Scrum turned into a report to the Scrum Master or a manager instead of the Developers' planning event for the Sprint Goal.",
      "Forecast that simulates many futures from throughput history and reports probabilities."
    ],
    "correct": [
      0
    ],
    "explanation": "Cumulative flow diagram (CFD): Stacked bands of items per state over time; shows WIP, approximate cycle time, throughput and bottlenecks.",
    "section": "Refresher: Cumulative flow diagram (CFD)"
  },
  {
    "id": 1104,
    "area": "Forecasting and Release Planning",
    "type": "single",
    "text": "Which statement best describes «Monte Carlo simulation»?",
    "options": [
      "Stacked bands of items per state over time; shows WIP, approximate cycle time, throughput and bottlenecks.",
      "Working session in which the Scrum Team and key stakeholders inspect the outcome of the Sprint and decide on adaptations; at most 4 hours for a one-month Sprint.",
      "Complicated: experts can work out the answer in advance.",
      "Forecast that simulates many futures from throughput history and reports probabilities."
    ],
    "correct": [
      3
    ],
    "explanation": "Monte Carlo simulation: Forecast that simulates many futures from throughput history and reports probabilities.",
    "section": "Refresher: Monte Carlo simulation"
  }
];
