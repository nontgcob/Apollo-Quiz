/**
 * Mock examples for demo purposes
 */
export function getMockExamples() {
  return [
    {
      id: 1,
      title: "Photosynthesis & Plant Biology",
      description: "Biology fundamentals about how plants convert light into energy",
      context: `Photosynthesis is the process by which plants use sunlight, water, and carbon dioxide to produce oxygen and energy in the form of sugar. This process primarily occurs in the chloroplasts of plant cells, which contain the green pigment chlorophyll. Chlorophyll absorbs light energy, particularly from the blue and red portions of the electromagnetic spectrum, while reflecting green light, which is why plants appear green.

The photosynthesis process consists of two main stages: the light-dependent reactions and the light-independent reactions (Calvin cycle). During the light-dependent reactions, which occur in the thylakoid membranes, light energy is converted into chemical energy in the form of ATP and NADPH. Water molecules are split, releasing oxygen as a byproduct.

The Calvin cycle takes place in the stroma of the chloroplast. Here, ATP and NADPH from the light-dependent reactions are used to convert carbon dioxide into glucose through a series of chemical reactions. This process is called carbon fixation.

Plants are autotrophs, meaning they can produce their own food through photosynthesis. This ability makes them the foundation of most food chains on Earth, as they provide energy for heterotrophs (organisms that cannot produce their own food). The oxygen produced during photosynthesis is also essential for most life on Earth, as it is used in cellular respiration by both plants and animals.`,
      instruction: "Focus on the main concepts and processes, not specific terminology",
      numberOfQuestions: 5,
      expectedOutput: {
        questions: [
          {
            question: "What is the primary purpose of photosynthesis?",
            choices: [
              "To produce oxygen for animals",
              "To convert light energy into chemical energy stored as sugar",
              "To absorb carbon dioxide from the atmosphere",
              "To make plants appear green"
            ],
            correctAnswer: 1
          },
          {
            question: "Why do plants appear green to our eyes?",
            choices: [
              "Because they absorb green light energy",
              "Because chlorophyll is naturally green",
              "Because they reflect green light while absorbing other colors",
              "Because they produce green oxygen"
            ],
            correctAnswer: 2
          },
          {
            question: "What are the two main stages of photosynthesis?",
            choices: [
              "Oxygen production and carbon absorption",
              "Light-dependent reactions and the Calvin cycle",
              "Water splitting and sugar creation",
              "Chloroplast formation and energy storage"
            ],
            correctAnswer: 1
          },
          {
            question: "What is an autotroph?",
            choices: [
              "An organism that eats plants",
              "An organism that produces oxygen",
              "An organism that can produce its own food",
              "An organism that lives in water"
            ],
            correctAnswer: 2
          },
          {
            question: "Where does the Calvin cycle occur?",
            choices: [
              "In the thylakoid membranes",
              "In the stroma of the chloroplast",
              "In the cell wall",
              "In the roots of the plant"
            ],
            correctAnswer: 1
          }
        ]
      }
    },
    {
      id: 2,
      title: "World War II History",
      description: "Key events and turning points of the Second World War",
      context: `World War II was a global conflict that lasted from 1939 to 1945, involving the vast majority of the world's nations. The war was primarily fought between two major alliances: the Allies (including the United States, the Soviet Union, the United Kingdom, and China) and the Axis powers (primarily Nazi Germany, Imperial Japan, and Fascist Italy).

The war began on September 1, 1939, when Nazi Germany, led by Adolf Hitler, invaded Poland. This prompted France and the United Kingdom to declare war on Germany. The conflict quickly spread across Europe, with Germany achieving rapid victories through a military strategy known as "Blitzkrieg" or "lightning war."

Several key turning points shaped the outcome of the war. The Battle of Stalingrad (1942-1943) marked the beginning of Germany's retreat on the Eastern Front. The D-Day invasion of Normandy on June 6, 1944, opened up a second front in Western Europe, putting immense pressure on German forces. In the Pacific theater, the Battle of Midway in 1942 turned the tide against Japan.

The war had devastating consequences, resulting in an estimated 70-85 million deaths, making it the deadliest conflict in human history. The Holocaust, the systematic genocide of six million Jews and millions of others by Nazi Germany, remains one of history's darkest chapters.

The war ended in Europe on May 8, 1945 (V-E Day), following Germany's surrender. Japan surrendered on August 15, 1945 (V-J Day), after the United States dropped atomic bombs on Hiroshima and Nagasaki. The war fundamentally reshaped the global political landscape, leading to the emergence of the United States and Soviet Union as superpowers and setting the stage for the Cold War.`,
      instruction: "Create questions about major events and their significance",
      numberOfQuestions: 5,
      expectedOutput: {
        questions: [
          {
            question: "What event marked the beginning of World War II?",
            choices: [
              "The bombing of Pearl Harbor",
              "Germany's invasion of Poland",
              "The Battle of Stalingrad",
              "The D-Day invasion"
            ],
            correctAnswer: 1
          },
          {
            question: "Which battle is considered a major turning point on the Eastern Front?",
            choices: [
              "Battle of Midway",
              "D-Day invasion of Normandy",
              "Battle of Stalingrad",
              "Battle of Britain"
            ],
            correctAnswer: 2
          },
          {
            question: "What was the German military strategy of rapid, overwhelming force called?",
            choices: [
              "Blitzkrieg",
              "Kamikaze",
              "Trench warfare",
              "Island hopping"
            ],
            correctAnswer: 0
          },
          {
            question: "What was the estimated death toll of World War II?",
            choices: [
              "20-30 million",
              "40-50 million",
              "70-85 million",
              "100-120 million"
            ],
            correctAnswer: 2
          },
          {
            question: "What major geopolitical outcome resulted from World War II?",
            choices: [
              "The formation of the League of Nations",
              "The unification of Germany",
              "The emergence of US and Soviet Union as superpowers",
              "The end of all colonial empires"
            ],
            correctAnswer: 2
          }
        ]
      }
    },
    {
      id: 3,
      title: "Machine Learning Basics",
      description: "Fundamental concepts in artificial intelligence and machine learning",
      context: `Machine Learning (ML) is a subset of artificial intelligence that enables computer systems to learn and improve from experience without being explicitly programmed. Instead of following pre-written instructions, ML algorithms identify patterns in data and make decisions based on those patterns.

There are three main types of machine learning: supervised learning, unsupervised learning, and reinforcement learning. In supervised learning, the algorithm learns from labeled training data, where each example includes both input features and the correct output. Common applications include image classification, spam detection, and price prediction.

Unsupervised learning works with unlabeled data, where the algorithm must find patterns and structures on its own. Clustering customers into groups based on purchasing behavior is an example of unsupervised learning. The algorithm discovers hidden patterns without being told what to look for.

Reinforcement learning involves an agent learning to make decisions by performing actions and receiving rewards or penalties. The agent learns through trial and error, similar to how humans learn from consequences. This approach is commonly used in game-playing AI, robotics, and autonomous vehicles.

Neural networks are a popular approach to machine learning, inspired by the structure of the human brain. They consist of interconnected nodes (neurons) organized in layers. Deep learning refers to neural networks with many layers, which can learn increasingly complex features from data. Deep learning has revolutionized fields like computer vision, natural language processing, and speech recognition.

Training a machine learning model involves feeding it data, allowing it to make predictions, calculating errors in those predictions, and adjusting the model's parameters to reduce errors. This process is repeated many times until the model achieves acceptable performance.`,
      instruction: "Focus on understanding the different types and core concepts",
      numberOfQuestions: 5,
      expectedOutput: {
        questions: [
          {
            question: "What is the key characteristic of machine learning?",
            choices: [
              "It requires extensive manual programming for each task",
              "It learns and improves from experience without explicit programming",
              "It only works with numerical data",
              "It can only be used for image recognition"
            ],
            correctAnswer: 1
          },
          {
            question: "Which type of machine learning uses labeled training data?",
            choices: [
              "Unsupervised learning",
              "Reinforcement learning",
              "Supervised learning",
              "Deep learning"
            ],
            correctAnswer: 2
          },
          {
            question: "How does reinforcement learning work?",
            choices: [
              "By analyzing labeled datasets",
              "By finding patterns in unlabeled data",
              "By learning through trial and error with rewards and penalties",
              "By copying human brain structure exactly"
            ],
            correctAnswer: 2
          },
          {
            question: "What is deep learning?",
            choices: [
              "Learning from very large datasets",
              "Neural networks with many layers",
              "The most basic form of machine learning",
              "Learning that takes a long time"
            ],
            correctAnswer: 1
          },
          {
            question: "What is an example of unsupervised learning?",
            choices: [
              "Spam email detection",
              "Image classification with labeled photos",
              "Clustering customers by purchasing behavior",
              "Teaching a robot to walk through rewards"
            ],
            correctAnswer: 2
          }
        ]
      }
    }
  ];
}
