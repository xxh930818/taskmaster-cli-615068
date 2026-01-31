import { Scenario } from '@/types';

export const scenarios: Scenario[] = [
  {
    id: 'restaurant',
    title: 'At the Restaurant',
    description: 'Practice ordering food and making requests at a restaurant',
    difficulty: 'beginner',
    category: 'Daily Life',
    dialogues: [
      {
        role: 'assistant',
        text: 'Welcome to our restaurant! How many people are in your party?',
        translation: '欢迎光临我们餐厅！请问您有几位？',
      },
      {
        role: 'user',
        text: 'There are two of us. Can we get a table by the window?',
        translation: '我们有两位。可以给我们一个靠窗的位置吗？',
      },
      {
        role: 'assistant',
        text: 'Of course! Right this way. Here are your menus.',
        translation: '当然可以！请往这边走。这是您的菜单。',
      },
      {
        role: 'user',
        text: 'Thank you. I would like to start with the Caesar salad.',
        translation: '谢谢。我想先点一份凯撒沙拉。',
      },
      {
        role: 'assistant',
        text: 'Excellent choice. What would you like for your main course?',
        translation: '很好的选择。您主菜想要什么？',
      },
      {
        role: 'user',
        text: 'I will have the grilled salmon with vegetables.',
        translation: '我要烤三文鱼配蔬菜。',
      },
    ],
    tips: [
      'Use "I would like" instead of "I want" for more politeness',
      'Don\'t forget to say "please" and "thank you"',
      'You can ask for recommendations if you\'re unsure',
    ],
  },
  {
    id: 'directions',
    title: 'Asking for Directions',
    description: 'Learn how to ask for and give directions in English',
    difficulty: 'beginner',
    category: 'Travel',
    dialogues: [
      {
        role: 'user',
        text: 'Excuse me, could you tell me how to get to the train station?',
        translation: '打扰一下，请问去火车站怎么走？',
      },
      {
        role: 'assistant',
        text: 'Sure! Go straight down this street for two blocks, then turn left.',
        translation: '当然可以！沿着这条街直走两个街区，然后左转。',
      },
      {
        role: 'user',
        text: 'Is it far from here?',
        translation: '离这里远吗？',
      },
      {
        role: 'assistant',
        text: 'Not really. It\'s about a 10-minute walk.',
        translation: '不太远。步行大约10分钟。',
      },
      {
        role: 'user',
        text: 'Thank you very much for your help.',
        translation: '非常感谢您的帮助。',
      },
      {
        role: 'assistant',
        text: 'You\'re welcome! Have a safe trip.',
        translation: '不客气！祝您旅途平安。',
      },
    ],
    tips: [
      'Start with "Excuse me" to get someone\'s attention politely',
      'Key direction words: straight, left, right, corner, block',
      'Don\'t be afraid to ask people to repeat or speak slowly',
    ],
  },
  {
    id: 'hotel',
    title: 'Hotel Check-in',
    description: 'Practice checking into a hotel and making requests',
    difficulty: 'intermediate',
    category: 'Travel',
    dialogues: [
      {
        role: 'assistant',
        text: 'Good afternoon! Welcome to the Grand Hotel. How may I help you?',
        translation: '下午好！欢迎来到格兰德酒店。有什么可以帮您的吗？',
      },
      {
        role: 'user',
        text: 'Hi, I have a reservation under the name Johnson.',
        translation: '你好，我有一个以约翰逊这个名字预订的房间。',
      },
      {
        role: 'assistant',
        text: 'Let me check... Yes, I see your reservation for a deluxe room for three nights.',
        translation: '让我查一下... 是的，我看到了您的预订，豪华房间，住三晚。',
      },
      {
        role: 'user',
        text: 'Perfect. What time is breakfast served?',
        translation: '太好了。早餐几点供应？',
      },
      {
        role: 'assistant',
        text: 'Breakfast is served from 6:30 AM to 10:00 AM in the restaurant on the first floor.',
        translation: '早餐时间是早上6:30到10:00，地点在一楼的餐厅。',
      },
      {
        role: 'user',
        text: 'Great. Could I also get a room with a view of the city?',
        translation: '太好了。我可以要一个能看到城市景观的房间吗？',
      },
      {
        role: 'assistant',
        text: 'I will do my best to accommodate that request. Here is your key card.',
        translation: '我会尽力满足您的要求。这是您的房卡。',
      },
    ],
    tips: [
      'Have your reservation details ready (dates, name, confirmation number)',
      'Common requests: extra towels, wake-up call, late checkout',
      'The front desk can help with taxi bookings and local information',
    ],
  },
  {
    id: 'interview',
    title: 'Job Interview',
    description: 'Practice common job interview questions and answers',
    difficulty: 'advanced',
    category: 'Business',
    dialogues: [
      {
        role: 'assistant',
        text: 'Tell me about yourself and your background.',
        translation: '请介绍一下你自己和你的背景。',
      },
      {
        role: 'user',
        text: 'I have five years of experience in digital marketing, specializing in social media campaigns.',
        translation: '我有五年的数字营销经验，专门从事社交媒体活动。',
      },
      {
        role: 'assistant',
        text: 'What interests you about this position?',
        translation: '这个职位有什么吸引你的地方？',
      },
      {
        role: 'user',
        text: 'I admire your company\'s innovative approach and the opportunity to work with a talented team.',
        translation: '我很欣赏贵公司的创新方式以及与才华横溢的团队合作的机会。',
      },
      {
        role: 'assistant',
        text: 'What is your greatest strength?',
        translation: '你最大的优势是什么？',
      },
      {
        role: 'user',
        text: 'I am a strong communicator and I excel at problem-solving in fast-paced environments.',
        translation: '我是一个很强的沟通者，擅长在快节奏的环境中解决问题。',
      },
      {
        role: 'assistant',
        text: 'Do you have any questions for us?',
        translation: '你有什么问题想问我们吗？',
      },
      {
        role: 'user',
        text: 'Yes, what does success look like in this position for the first year?',
        translation: '有的，这个职位在第一年成功的目标是什么？',
      },
    ],
    tips: [
      'Research the company beforehand',
      'Use the STAR method: Situation, Task, Action, Result',
      'Prepare questions to ask the interviewer',
      'Be confident but honest about your skills',
    ],
  },
  {
    id: 'shopping',
    title: 'Shopping',
    description: 'Practice shopping conversations, from finding items to making purchases',
    difficulty: 'beginner',
    category: 'Daily Life',
    dialogues: [
      {
        role: 'user',
        text: 'Excuse me, where can I find the shoes department?',
        translation: '打扰一下，鞋类部门在哪里？',
      },
      {
        role: 'assistant',
        text: 'It\'s on the second floor, right next to the escalator.',
        translation: '在二楼，就在自动扶梯旁边。',
      },
      {
        role: 'user',
        text: 'Thank you. Do these come in different colors?',
        translation: '谢谢。这些有不同的颜色吗？',
      },
      {
        role: 'assistant',
        text: 'Yes, they are available in black, brown, and navy blue.',
        translation: '是的，有黑色、棕色和藏青色可选。',
      },
      {
        role: 'user',
        text: 'Can I try these on in size 8?',
        translation: '我可以试穿一下8号的吗？',
      },
      {
        role: 'assistant',
        text: 'Certainly. The fitting rooms are right over there.',
        translation: '当然可以。试衣间就在那边。',
      },
      {
        role: 'user',
        text: 'I will take them. Do you accept credit cards?',
        translation: '我要买下它们。你们接受信用卡吗？',
      },
      {
        role: 'assistant',
        text: 'Yes, we accept all major credit cards.',
        translation: '是的，我们接受所有主要的信用卡。',
      },
    ],
    tips: [
      'Use "Can I try this on?" when you want to test clothes',
      'Ask about return policies before buying',
      'Common questions: "How much is this?", "Is this on sale?"',
    ],
  },
  {
    id: 'doctor',
    title: 'At the Doctor\'s Office',
    description: 'Practice describing symptoms and understanding medical advice',
    difficulty: 'intermediate',
    category: 'Health',
    dialogues: [
      {
        role: 'assistant',
        text: 'Good morning. What seems to be the problem today?',
        translation: '早上好。今天有什么不舒服的吗？',
      },
      {
        role: 'user',
        text: 'I have had a headache and a sore throat for three days.',
        translation: '我头痛和喉咙痛已经三天了。',
      },
      {
        role: 'assistant',
        text: 'I see. Are you experiencing any other symptoms?',
        translation: '我明白了。您还有其他症状吗？',
      },
      {
        role: 'user',
        text: 'Yes, I also feel a bit feverish and have no appetite.',
        translation: '是的，我还觉得有点发烧，没有食欲。',
      },
      {
        role: 'assistant',
        text: 'Let me check your temperature and blood pressure.',
        translation: '让我量一下您的体温和血压。',
      },
      {
        role: 'user',
        text: 'Do you think it\'s serious?',
        translation: '您觉得严重吗？',
      },
      {
        role: 'assistant',
        text: 'It appears to be a viral infection. Get plenty of rest and drink lots of fluids.',
        translation: '看起来是病毒感染。多休息，多喝水。',
      },
      {
        role: 'user',
        text: 'When should I feel better?',
        translation: '我大概什么时候能好？',
      },
      {
        role: 'assistant',
        text: 'You should start feeling better in a few days. Come back if symptoms worsen.',
        translation: '几天内您应该会开始感觉好转。如果症状加重，请再来就诊。',
      },
    ],
    tips: [
      'Be specific when describing symptoms: how long, how severe, what type of pain',
      'Use body parts: headache, stomachache, backache, sore throat',
      'Don\'t hesitate to ask the doctor to explain medical terms',
    ],
  },
];

export function getScenarioById(id: string): Scenario | undefined {
  return scenarios.find((scenario) => scenario.id === id);
}

export function getScenariosByDifficulty(difficulty: Scenario['difficulty']): Scenario[] {
  return scenarios.filter((scenario) => scenario.difficulty === difficulty);
}

export function getScenariosByCategory(category: string): Scenario[] {
  return scenarios.filter((scenario) => scenario.category === category);
}
