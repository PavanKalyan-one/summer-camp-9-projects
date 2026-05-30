questions = [

    {
        "question": "Capital of India",
        "answer": "Delhi"
    },

    {
        "question": "2 + 2",
        "answer": "4"
    },

    {
        "question": "Python is programming language yes or no",
        "answer": "yes"
    },

    {
        "question": "National Animal of India",
        "answer": "Tiger"
    },

    {
        "question": "5 * 5",
        "answer": "25"
    },

    {
        "question": "Sun rises in East yes or no",
        "answer": "yes"
    },

    {
        "question": "HTML stands for Hyper Text Markup Language yes or no",
        "answer": "yes"
    },

    {
        "question": "How many days in week",
        "answer": "7"
    },

    {
        "question": "Which planet we live on",
        "answer": "Earth"
    },

    {
        "question": "Water color",
        "answer": "Transparent"
    }
]

score = 0
correct = 0
wrong = 0

print("================================")
print("       ULTRA QUIZ GAME")
print("================================")

name = input("Enter Your Name: ")

print("\nWelcome", name)
print("Quiz Starting...\n")

level = 1

for q in questions:

    print("\n------------------------")
    print("LEVEL", level)
    print(q["question"])

    user = input("Enter Answer: ")

    if user == q["answer"]:

        print("✅ Correct Answer")

        score = score + 10
        correct = correct + 1

    else:

        print("❌ Wrong Answer")
        print("Correct Answer is:", q["answer"])

        wrong = wrong + 1

    level = level + 1

print("\n================================")
print("          QUIZ RESULT")
print("================================")

print("Player Name   :", name)
print("Correct       :", correct)
print("Wrong         :", wrong)
print("Final Score   :", score)

percentage = score / 100 * 100

print("Percentage    :", percentage, "%")

if score >= 90:

    print("🏆 Rank : MASTER")
    print("Excellent Performance")

elif score >= 70:

    print("🥇 Rank : PRO PLAYER")
    print("Very Good")

elif score >= 50:

    print("🥈 Rank : GOOD")
    print("Nice Try")

else:

    print("🥉 Rank : BEGINNER")
    print("Practice More")

print("\nTHANK YOU FOR PLAYING")