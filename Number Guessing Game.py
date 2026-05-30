secret = 7
chance = 3
win = False

print("NUMBER GUESS GAME")

while chance > 0:
    guess = int(input("Enter number: "))

    if guess == secret:
        print("You Win!")
        win = True
        break

    elif guess > secret:
        print("Too High")

    else:
        print("Too Low")

    chance = chance - 1
    print("Chances Left:", chance)

if win == False:
    print("Game Over")
