/* Content for PSafe Toolkit. Plain-language scripts and habits for team leads. */
window.PSAFE_TOOLKIT = {
  categories: [
    { id: "all", label: "All" },
    { id: "favorites", label: "Favorites" },
    { id: "one-on-one", label: "Hard 1-on-1s" },
    { id: "debrief", label: "Mistake debriefs" },
    { id: "meeting", label: "Team meetings" },
    { id: "feedback", label: "Tough feedback" },
    { id: "dissent", label: "Welcoming dissent" },
    { id: "retro", label: "Retrospectives" }
  ],

  scripts: [
    {
      id: "1on1-open",
      category: "one-on-one",
      title: "Open a hard 1-on-1 without putting them on trial",
      situation: "You need to talk about a real concern, and you can feel yourself bracing.",
      trySaying: "I want to talk about something that matters, and I want us to look at it together. My aim is to understand what happened and what would help, not to catch you out.",
      skipSaying: "We need to talk. You know what this is about.",
      why: "People listen more carefully when they know the purpose and the relationship is not on the line. A vague opening makes them guess, and guessing often sounds like threat."
    },
    {
      id: "1on1-quiet",
      category: "one-on-one",
      title: "When someone goes quiet in a 1-on-1",
      situation: "You asked a direct question and got a short, careful answer.",
      trySaying: "I notice this got quieter. You do not have to have a polished answer. What are you seeing that I might be missing?",
      skipSaying: "Come on, just be honest with me.",
      why: "Pressure to 'be honest' can raise the stakes. Naming the quiet and lowering the bar for a complete answer makes it safer to start."
    },
    {
      id: "1on1-help",
      category: "one-on-one",
      title: "Invite a request for help",
      situation: "You suspect someone is stuck and hoping you will not notice.",
      trySaying: "What is harder than it looks from the outside? Asking for help here is part of the job, not a mark against you.",
      skipSaying: "Why didn't you come to me sooner?",
      why: "A late request for help is often a safety problem, not a character problem. Curiosity first keeps the door open next time."
    },
    {
      id: "1on1-close",
      category: "one-on-one",
      title: "Close a hard 1-on-1 cleanly",
      situation: "The conversation was tense, and you both need a clear next step.",
      trySaying: "Here is what I heard. Here is what I will do. Here is what I am asking of you. Did I miss anything you want on the table?",
      skipSaying: "Okay, I think we're good. Let's move on.",
      why: "A clean close shows you listened and that speaking up led somewhere. People remember the ending."
    },
    {
      id: "debrief-first",
      category: "debrief",
      title: "Start a mistake debrief without blame",
      situation: "Something went wrong, and the room is waiting to see who gets named.",
      trySaying: "Let's reconstruct what happened, step by step. I want the facts and the conditions around them. Blame will not help us learn.",
      skipSaying: "Who dropped the ball?",
      why: "If the first question is about a person, people protect themselves. If the first question is about the sequence, people can tell the truth."
    },
    {
      id: "debrief-own",
      category: "debrief",
      title: "Go first with your own part",
      situation: "You had a hand in the miss, even a small one, and the team is watching.",
      trySaying: "I will start with my part. I assumed the handoff was clear, and I did not check. That made this more likely.",
      skipSaying: "I'm not going to dwell on my side. Let's talk about execution.",
      why: "When a leader names their own miss, it becomes safer for others to name theirs. People copy what happens to the first speaker."
    },
    {
      id: "debrief-near",
      category: "debrief",
      title: "Treat a near miss as useful news",
      situation: "Someone reports a close call that did not become a failure.",
      trySaying: "Thank you for raising this while it is still small. Walk me through what you noticed, and what almost happened.",
      skipSaying: "Well, no harm done. Let's not make a big deal of it.",
      why: "Near misses are cheap lessons. If they are brushed off, the next signal may stay quiet until it is expensive."
    },
    {
      id: "debrief-learn",
      category: "debrief",
      title: "Turn the debrief into one change",
      situation: "The conversation was honest, and now it needs to land somewhere.",
      trySaying: "What is one change we will make so this is less likely next time? Who owns it, and when will we check?",
      skipSaying: "Let's all just be more careful.",
      why: "Learning needs a next step. 'Be more careful' puts the load back on individuals and skips the system that shaped the miss."
    },
    {
      id: "meet-dissent",
      category: "meeting",
      title: "Set the rule before a hard decision",
      situation: "The team is about to debate a plan, and agreement is arriving too quickly.",
      trySaying: "Push hard on the plan, not the person. I want the strongest concern in the room before we lock this in.",
      skipSaying: "I think we all agree, so let's not reopen this.",
      why: "Naming the norm up front tells people that challenging an idea is part of the job. Research on project teams has linked task conflict with stronger performance when psychological safety is high."
    },
    {
      id: "meet-seat",
      category: "meeting",
      title: "Ask what people see from their seat",
      situation: "A kickoff or review is moving fast, and some roles have not spoken.",
      trySaying: "Let's go around once. What do you see from your seat that the rest of us might miss?",
      skipSaying: "Any comments? No? Great, moving on.",
      why: "A general 'any comments?' favors the fastest voice. A round that names each seat builds shared knowledge and shows that every role counts."
    },
    {
      id: "meet-remote",
      category: "meeting",
      title: "Invite remote voices first",
      situation: "Some people are in the room and others are on a call.",
      trySaying: "It is harder to break in on a call, so I will start with the people on screen. What are you seeing?",
      skipSaying: "Folks on the phone, jump in whenever.",
      why: "Distance makes silence easy. Going to remote people first removes the race to unmute. Studies of dispersed teams have linked a safer communication climate with fewer of those collaboration snags."
    },
    {
      id: "meet-hunch",
      category: "meeting",
      title: "Make room for a hunch",
      situation: "You want early signals, not only fully proven concerns.",
      trySaying: "What is a hunch you have not said out loud yet? You do not need data to raise it. A feeling is enough to start.",
      skipSaying: "If you don't have evidence, keep it to yourself.",
      why: "People share what they are sure of more readily. Psychological safety matters most for the half-sure knowledge, the 'this might be nothing, but…' that can still be useful."
    },
    {
      id: "fb-specific",
      category: "feedback",
      title: "Give tough feedback on the work, not the person",
      situation: "You need to name a gap without turning it into a verdict on someone's worth.",
      trySaying: "I want to talk about the draft, not about you. Here is the specific gap I see, and here is the impact. What is your read?",
      skipSaying: "This just isn't good enough. You need to step up.",
      why: "Specific work feedback can be acted on. Global labels make people defend themselves instead of improving the work."
    },
    {
      id: "fb-ask",
      category: "feedback",
      title: "Ask before you prescribe",
      situation: "You have a view, and you might be missing context.",
      trySaying: "Before I share my view, what was going on from your side? What had you already tried?",
      skipSaying: "Here's what you should have done.",
      why: "Asking first often surfaces constraints you cannot see. It also shows that feedback is a conversation, not a sentence."
    },
    {
      id: "fb-public",
      category: "feedback",
      title: "Keep hard feedback private",
      situation: "You are frustrated in a meeting and tempted to correct someone in front of the group.",
      trySaying: "Let's take this offline after the meeting so we can look at it properly.",
      skipSaying: "I need to stop you there. That was the wrong call, and everyone should hear why.",
      why: "Public correction raises the social cost of being wrong. Save the group for the work. Save the person for a private conversation, unless safety requires an immediate stop."
    },
    {
      id: "fb-receive",
      category: "feedback",
      title: "Receive feedback without shutting it down",
      situation: "Someone is giving you feedback, and your first impulse is to explain.",
      trySaying: "Thank you. Let me make sure I have it. You are saying X, and the impact was Y. Did I get that right?",
      skipSaying: "That's not fair. Here's why I did it that way.",
      why: "Your team watches what happens when someone challenges you. A calm first response teaches more than a speech about open culture."
    },
    {
      id: "dis-label",
      category: "dissent",
      title: "Take the complainer label off the table",
      situation: "Someone raises a problem and looks braced for a negative reaction.",
      trySaying: "Raising a problem here makes you useful, not negative. Tell me more about what you are seeing.",
      skipSaying: "Let's stay positive. I need solutions, not complaints.",
      why: "People often stay silent because they fear a label, not because they have nothing to say. Naming that fear and responding to the issue first lowers the cost of speaking up."
    },
    {
      id: "dis-nosolution",
      category: "dissent",
      title: "Welcome a problem before the fix is ready",
      situation: "Someone flags a concern and does not yet have a solution.",
      trySaying: "Thank you. You do not need a full solution to raise this. What are you seeing, and what have you already tried?",
      skipSaying: "Don't bring me problems. Bring me solutions.",
      why: "People often see a problem before they know how to fix it. If a ready-made solution is the ticket to speak, early signals arrive late. Curiosity first does not lower the standard for a later decision."
    },
    {
      id: "dis-against",
      category: "dissent",
      title: "Ask for the strongest case against the plan",
      situation: "The team is converging, and you want a real stress test.",
      trySaying: "What is the best argument for not doing this? I am asking someone to make that case on purpose.",
      skipSaying: "If nobody objects, I'll take that as a yes.",
      why: "Silence is not consent. Giving dissent an assignment makes it helpful instead of disloyal."
    },
    {
      id: "dis-follow",
      category: "dissent",
      title: "Close the loop after someone speaks up",
      situation: "A concern was raised last week, and nothing visible has happened since.",
      trySaying: "You raised X. Here is what we did, or why we cannot change it yet. I did not want that to disappear.",
      skipSaying: "Yeah, we heard you. We'll keep it in mind.",
      why: "Follow-through shows that speaking up led somewhere. If concerns vanish, people learn that raising them only leaves a mark on the speaker."
    },
    {
      id: "retro-safe",
      category: "retro",
      title: "Open a retrospective as a learning review",
      situation: "The team is about to look back, and people may expect a hunt for fault.",
      trySaying: "This is a learning review. We will look at what helped, what got in the way, and what we will try next. The goal is a better next round, not a verdict.",
      skipSaying: "Let's be brutally honest about who messed up.",
      why: "The opening frame decides what people will risk saying. 'Brutally honest' often means socially expensive."
    },
    {
      id: "retro-try",
      category: "retro",
      title: "Count small experiments, including misses",
      situation: "The retro is drifting toward wins only.",
      trySaying: "What did we try, even if it did not work? What did that teach us?",
      skipSaying: "Let's keep this upbeat and focus on the wins.",
      why: "If only wins get mentioned, the team learns less. Safety does its job when misses can be talked about without blame. Psychological safety helps most when it turns into learning."
    },
    {
      id: "retro-write",
      category: "retro",
      title: "Write down one lesson before you leave",
      situation: "The conversation was rich, and you can already feel it fading.",
      trySaying: "Before we close, what is one lesson we should write down so it does not walk out of the room?",
      skipSaying: "Good discussion. I'll remember the main points.",
      why: "A short written note keeps learning from depending on memory. It also gives the next retro a place to start."
    },
    {
      id: "retro-new",
      category: "retro",
      title: "Make room for the newest person",
      situation: "A new teammate is in the retro and has not spoken.",
      trySaying: "You have fresh eyes. What felt confusing, or harder than it needed to be?",
      skipSaying: "You'll get the hang of how we do retros.",
      why: "Newcomers have the least sense of what is safe to say. A specific, low-stakes question gives them an easy first step."
    }
  ],

  habits: [
    { id: "h01", title: "Ask one more question", practice: "In your next conversation, ask one follow-up before you give advice.", reflect: "Did the extra question change what you heard?" },
    { id: "h02", title: "Thank a concern", practice: "The next time someone raises a problem, thank them before you respond to the content.", reflect: "What did your first sentence do to the conversation?" },
    { id: "h03", title: "Name your own miss", practice: "Tell one person about a small mistake you made and what you learned.", reflect: "How did it feel to go first?" },
    { id: "h04", title: "Invite a hunch", practice: "Ask someone, \"What's a hunch you haven't said out loud yet?\"", reflect: "Did anything useful surface that was not fully proven?" },
    { id: "h05", title: "Go to the quiet seat", practice: "In a meeting, ask the person who has spoken least what they see from their seat.", reflect: "What did you hear that the fast talkers did not say?" },
    { id: "h06", title: "Start with remote voices", practice: "If anyone is on a call, ask them first.", reflect: "Did the order of speaking change who got heard?" },
    { id: "h07", title: "Separate idea from author", practice: "In a debate, talk about \"the plan\" or \"option B,\" not \"Maya's idea.\"", reflect: "Did that make it easier to test the idea?" },
    { id: "h08", title: "Hear the problem first", practice: "When someone brings a concern, say \"Tell me more\" before \"What's your solution?\"", reflect: "What did you learn by waiting?" },
    { id: "h09", title: "Close one loop", practice: "Follow up on one concern someone raised earlier, even if the answer is \"not yet.\"", reflect: "Did closing the loop seem to matter to them?" },
    { id: "h10", title: "Make help ordinary", practice: "Say out loud that asking for help is part of the job, then ask someone what is harder than it looks.", reflect: "Did they name a snag they might have hidden?" },
    { id: "h11", title: "Pause after a challenge", practice: "When someone pushes back on your idea, thank them and ask a follow-up before you defend.", reflect: "What happened to the tone after you paused?" },
    { id: "h12", title: "Drop one label", practice: "Notice if you think of someone as \"negative\" or \"difficult.\" Describe the issue instead of the person.", reflect: "Did the new wording change how you saw them?" },
    { id: "h13", title: "Practice before it counts", practice: "If a change is coming, run a low-stakes dry run or walkthrough.", reflect: "What rough spot showed up while it was still cheap?" },
    { id: "h14", title: "Ask for the case against", practice: "Before a decision, ask, \"What is the best argument for not doing this?\"", reflect: "Did a real risk appear that agreement had covered?" },
    { id: "h15", title: "Share the why", practice: "Before you explain a task, explain why it matters.", reflect: "Did people ask better questions once the reason was clear?" },
    { id: "h16", title: "Protect a near miss", practice: "If someone mentions a close call, treat it as useful news and ask what they noticed.", reflect: "What did the near miss teach while it was still small?" },
    { id: "h17", title: "Write one lesson", practice: "Write down one thing the team learned this week, even a small thing.", reflect: "Would that lesson have been lost by Friday?" },
    { id: "h18", title: "Check a handoff", practice: "Ask the person on the other side of a handoff what they need that they are not getting.", reflect: "Where does work break at the edge of your team?" },
    { id: "h19", title: "Make yourself known", practice: "Tell someone how you like to hear bad news, then react that way when it comes.", reflect: "Did you make it easier for them to reach you?" },
    { id: "h20", title: "Welcome a newcomer", practice: "Ask a newer person, \"What's confusing so far?\"", reflect: "What did fresh eyes catch?" },
    { id: "h21", title: "Give credit in public", practice: "Name one person's contribution in front of others, especially if their input changed a plan.", reflect: "Did visible respect make later speaking up more likely?" },
    { id: "h22", title: "Leave a few extra seconds", practice: "After you ask a question, wait longer than feels natural before filling the silence.", reflect: "Who spoke because you waited?" },
    { id: "h23", title: "Offer a second channel", practice: "Tell the team that a chat note or a later message counts as speaking up, then treat it that way.", reflect: "Did someone use the quieter path?" },
    { id: "h24", title: "Look at conditions, not character", practice: "When something slips, ask what in the process made the slip more likely.", reflect: "What condition had you been treating as a personal failing?" },
    { id: "h25", title: "Ask how they like feedback", practice: "Ask one person, \"How do you like to hear bad news?\"", reflect: "Will you use that the next time you give feedback?" },
    { id: "h26", title: "Count a small experiment", practice: "Ask, \"What did we try this week, and what did it teach us?\"", reflect: "Did a miss get mentioned without blame?" },
    { id: "h27", title: "Take rank off the table", practice: "Say that the newest person's view counts, then thank a junior concern in the moment.", reflect: "Did status still decide who talked?" },
    { id: "h28", title: "Repair quickly", practice: "If you shut someone down, even lightly, go back and reopen the conversation.", reflect: "What did a short repair make possible?" },
    { id: "h29", title: "Find two strangers", practice: "Notice two people who rarely talk and set up a short, work-focused chat.", reflect: "What would it take for them to raise a concern with each other?" },
    { id: "h30", title: "End with one next step", practice: "Close a meeting by naming one change, one owner, and one check-in.", reflect: "Did the conversation land somewhere people could see?" },
    { id: "h31", title: "Ask what you might be missing", practice: "Say to someone, \"What am I missing from where I sit?\"", reflect: "Did you hear a view your role cannot see?" },
    { id: "h32", title: "High bar, open door", practice: "Hold a high bar for the work, and keep a low bar for mentioning a worry.", reflect: "Did anyone test whether a half-formed concern was welcome?" },
    { id: "h33", title: "Thank a wrong hunch", practice: "If a concern turns out to be nothing, say you are glad they raised it.", reflect: "Will they raise the next one?" },
    { id: "h34", title: "Shorten the check-in", practice: "Replace one long update with a five-minute huddle and one real question.", reflect: "Did a small signal show up that a long meeting would have buried?" },
    { id: "h35", title: "Explain a no", practice: "If you cannot act on a concern, say why, and what would change the answer.", reflect: "Did the person leave knowing they were heard?" },
    { id: "h36", title: "Review your first sentence", practice: "After a hard conversation, write down the first sentence you used.", reflect: "Would you use that opening again tomorrow?" }
  ],

  assessment: {
    scale: [
      { value: 1, label: "Rarely" },
      { value: 2, label: "Seldom" },
      { value: 3, label: "Sometimes" },
      { value: 4, label: "Often" },
      { value: 5, label: "Almost always" }
    ],
    items: [
      {
        id: "speak",
        dimension: "Speaking up with concerns",
        prompt: "I invite people to raise concerns, even when they do not have a full solution yet.",
        coachId: "dis-nosolution"
      },
      {
        id: "mistakes",
        dimension: "Admitting mistakes without blame",
        prompt: "When something goes wrong, I look at what happened and the conditions around it before I look for someone to blame.",
        coachId: "debrief-first"
      },
      {
        id: "help",
        dimension: "Asking for help",
        prompt: "I make it easy for people to ask for help without looking weak or unprepared.",
        coachId: "1on1-help"
      },
      {
        id: "challenge",
        dimension: "Challenging plans safely",
        prompt: "I welcome pushback on plans, including pushback on my own ideas.",
        coachId: "fb-receive"
      },
      {
        id: "views",
        dimension: "Valuing different viewpoints",
        prompt: "I ask for different viewpoints, including from quieter, newer, or remote people.",
        coachId: "meet-seat"
      },
      {
        id: "hunch",
        dimension: "Making room for unfinished concerns",
        prompt: "I treat hunches and half-formed worries as useful early signals, not as claims that must be proven first.",
        coachId: "meet-hunch"
      },
      {
        id: "follow",
        dimension: "Following up after people speak",
        prompt: "After someone speaks up, I follow up so they can see what happened with what they raised.",
        coachId: "dis-follow"
      },
      {
        id: "model",
        dimension: "Modeling fallibility",
        prompt: "I admit my own mistakes in front of the team and treat them as chances to learn.",
        coachId: "debrief-own"
      }
    ]
  }
};
