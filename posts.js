/* The library. Newest first. Add a post here and it shows up on the site.
   video: put the YouTube, Instagram or TikTok link once the video is posted. */
window.POSTS = [
  { id: 'why-ai-makes-things-up', topic: 'AI', title: 'Why AI makes things up', date: '2026-12-27', video: '',
    body: ["AI can be completely wrong and sound completely sure.",
      "Here's why. A chatbot learned to write by predicting the next word, over and over, from a huge amount of text. It gets good at what sounds likely. Likely isn't always true.",
      "OpenAI points to another reason. When AI is graded only on right answers, a guess might score a point. \"I don't know\" never does. So it learns to guess.",
      "We've all met that person. You ask for directions, and they'd rather guess than say \"I don't know.\" You end up lost, and they sounded so confident.",
      "Now picture AI helping you shop. The price or return policy it gives you could be a guess too.",
      "So ask where the answer came from. Open the source and check it. And tell the AI it's okay to say it isn't sure."],
    lesson: 'Sounding sure and being right are two different things.', src: [['OpenAI on why language models hallucinate', 'https://openai.com/index/why-language-models-hallucinate/']] },
  { id: 'what-happens-when-ai-pays', topic: 'Payments', title: 'What happens when AI pays for something?', date: '2026-12-26', video: '',
    body: ["When AI buys something for you, it may never see your real card.",
      "Think about sending a kid to the store. You wouldn't hand over your whole wallet. You'd give them enough for milk and bread, and they'd bring back a receipt.",
      "The safer payment tools work a lot like that. Say you ask your agent to buy running shoes. It finds a pair and sends you a request: this store, this price. You check it and say yes. Then it gets a card number made for that one purchase. Your real number stays hidden.",
      "But here's the part to remember. The tool protects your card. It can't tell you if those are the right shoes, or if the price is any good. That's still your job.",
      "So before you tap yes, check three things: the store, the item and the total."],
    lesson: 'Give it a job and a limit, never the whole wallet.', src: [['Stripe on giving agents the ability to pay', 'https://stripe.com/blog/giving-agents-the-ability-to-pay']] },
  { id: 'the-company-behind-the-chips', topic: 'Chips', title: 'The company behind the chips', date: '2026-12-26', video: '',
    body: ["The company that made the chip in your phone probably isn't the name on your phone.",
      "A lot of famous tech companies design their chips, but they don't build them. They send the plans to someone else. For the most advanced chips, that's usually one company in Taiwan. It's called TSMC, and it makes more than 90 percent of them.",
      "So how did one company get that far ahead? It made a promise. It started in 1987 with a simple idea: we'll build your chips, and we won't sell our own against you.",
      "Think of a great point guard. He isn't trying to take your shot. He makes everybody else better, so everybody wants to play with him."],
    lesson: 'You can win big by helping other people win.', src: [['The Conversation on TSMC', 'https://theconversation.com/how-taiwan-came-to-dominate-the-global-chip-industry-276939']] },
  { id: 'the-cleanest-room', topic: 'Chips', title: 'The cleanest room', date: '2026-12-26', video: '',
    body: ["There's a room where you can't bring a regular piece of paper. It's too dirty.",
      "It's the room where chips are made. Paper sheds tiny specks you can't see. To you, that's nothing. To a chip, a speck like that is a boulder landing on a highway.",
      "So Intel says the air in its chip factories has a thousand times fewer particles than a hospital operating room. Workers cover up from head to toe. And that suit isn't there to protect the person from the chip. It protects the chip from the person.",
      "It has to stay that clean for a long time, because one chip can take about three months to make."],
    lesson: 'Small mistakes get big when the work gets small.', src: [['Intel on its clean rooms', 'https://www.hpcwire.com/off-the-wire/inside-an-intel-chip-fab-one-of-the-cleanest-conference-rooms-on-earth/'], ['SEMI on the three months', 'https://www.semi.org/en/blogs/semi-news/chip-industry-fun-facts-super-cleanroom-microchip-sprint-computing-power-moonshot-microscopic-scale']] },
  { id: 'the-laser-that-draws-chips', topic: 'Chips', title: 'The laser that draws chips', date: '2026-12-26', video: '',
    body: ["To make the best chips in the world, you have to blow up fifty thousand drops of metal every second.",
      "Here's why. Chips are drawn with light. But normal light is too wide to draw lines that small. It's like signing your name with a paint roller.",
      "So engineers needed a much finer kind of light, and it's really hard to make. They drop tiny beads of melted tin. A laser hits each one and flattens it like a pancake. Then a second hit turns it into a glowing ball about forty times hotter than the surface of the sun.",
      "That glow is the light that draws the chip. And only one company makes these machines: ASML, in the Netherlands."],
    lesson: "Sometimes the hard part isn't the thing you're making. It's making the tool.", src: [['IEEE Spectrum on the light source', 'https://spectrum.ieee.org/euv-light-source']] },
  { id: 'how-small-is-a-switch', topic: 'Chips', title: 'How small is a switch', date: '2026-12-26', video: '',
    body: ["The number on your phone's chip isn't real. Let me show you.",
      "Inside that chip are billions of tiny switches. So how small is one? Take a single human hair. It's roughly 80,000 nanometers wide.",
      "On a three nanometer chip, the key part of each switch is about sixteen to eighteen nanometers long. You could line up more than four thousand of them across that one hair.",
      "If it's called a three nanometer chip, why is that part sixteen? Because the number stopped being a measurement years ago. It's a name, like a shoe model. A smaller number means a newer generation, with more switches packed in."],
    lesson: "Don't just trust the number on the label. Ask what it measures.", src: [['Yahoo Tech on real chip sizes', 'https://tech.yahoo.com/computing/articles/moores-law-isnt-dead-just-000000478.html']] }
];

/* Coming next: topic, then title. Take a line out when its lesson goes up. */
window.NEXT = [
  ['Chips', 'Why AI runs on game chips'],
  ['Chips', 'Why fast chips sit and wait'],
  ['AI', 'How AI picks the next word'],
  ['Chips', 'Why your phone gets hot'],
  ['Chips', 'What is ticking in your phone']
];
