<!--
  STUDENT VERSION — generated from jeopardy-python.md by make_student_version.py.
  Edit the solutions file, then regenerate this one; don't edit by hand.
-->

# CS 2000 Python Review

## Variable Scope | Skill 7

### 100
Campus café: what prints? Explain why.

```python
coffee = 3

def order():
    coffee = 1

order()
print(coffee)
```

#### Answer
*Answer will be added later.*

### 200
Study-abroad budget: what prints? Explain why.

```python
budget = 100

def spend(budget):
    budget = budget - 20
    return budget

print(spend(50), budget)
```

#### Answer
*Answer will be added later.*

### 300
Movie theater ticket counter: what prints? Explain why.

```python
tickets = 0

def sell_ticket():
    global tickets
    tickets = tickets + 1
    return tickets

print(sell_ticket())
print(sell_ticket())
```

#### Answer
*Answer will be added later.*

### 400
Game night scoreboard: what happens? Explain why, and fix it.

```python
score = 0

def add_point():
    score = score + 1
    return score

print(add_point())
```

#### Answer
*Answer will be added later.*

### 500
Recycling drive: what prints? Explain why.

```python
total = 0

def add(n):
    global total
    total = total + n

def reset():
    total = 0

add(5)
reset()
add(3)
print(total)
```

#### Answer
*Answer will be added later.*

## Basic Functions | Skill 8

### 100
A car rental company only rents to drivers who are 25 or older.

Write **just the function header** (with type annotations) for `can_rent`, which takes a driver's age.

#### Answer
*Answer will be added later.*

### 200
Which docstring for `can_rent` meets expectations? Why?

```python
# A
"""takes an int and returns a bool"""

# B
"""checks whether a driver is old enough to rent a car (25+)"""
```

#### Answer
*Answer will be added later.*

### 300
A library charges **$0.50 per day** for late books, but never more than **$10** in total.

Implement:

```python
def late_fee(days: int) -> float:
    """library late fee: $0.50 per day, capped at $10"""
```

#### Answer
*Answer will be added later.*

### 400
A movie theater charges **$8** for ages 12 and under, **$15** for ages 13–64, and **$10** for ages 65 and up.

```python
def ticket_price(age: int) -> float:
    """movie ticket price based on age group"""
```

Write the `assert` tests that would catch a mistake like `<` instead of `<=`.

#### Answer
*Answer will be added later.*

### 500
Same theater prices ($8 for 12 and under, $15 for 13–64, $10 for 65+), but **matinee** showings are **$3 off**.

Design `ticket_price`, which takes an age and whether the showing is a matinee: type annotations, docstring, tests, and implementation.

#### Answer
*Answer will be added later.*

## Iteration: Lists | Skill 9

### 100
Eco tracker: what should go in the blank? Why?

```python
def total_growth(factors: list[float]) -> float:
    """multiplies all the growth factors together"""
    result = ___
    for f in factors:
        result = result * f
    return result
```

#### Answer
*Answer will be added later.*

### 200
Step counter: what prints? Explain the bug.

```python
def total_steps(days: list[int]) -> int:
    """total steps walked over all the days"""
    total = 0
    for steps in days:
        total = total + steps
        return total

print(total_steps([3000, 4000, 5000]))
```

#### Answer
*Answer will be added later.*

### 300
A streaming site wants to know how many movie titles are **longer than 10 characters**.

Design `count_long_titles`, which takes a list of titles. You must use `for ... in ...`.

#### Answer
*Answer will be added later.*

### 400
A professor wants only the passing exam scores.

Design `passing`, which takes a list of scores and returns a **new list** of the scores that are **60 or above**. You must use `for ... in ...`.

#### Answer
*Answer will be added later.*

### 500
A climate scientist has daily CO₂ readings (at least one reading).

Design `biggest_jump`, which returns the **largest increase from one day to the next** (or `0` if the readings never go up). You must use `for ... in ...`.

#### Answer
*Answer will be added later.*

## Aliasing & Mutation | Skill 10

### 100
Online shopping: what prints? Explain why.

```python
cart = ["shirt"]
bag = cart
bag.append("hat")
print(cart)
```

#### Answer
*Answer will be added later.*

### 200
What prints? Explain why.

```python
a = [1, 2]
b = a
b = b + [3]
print(a, b)
```

#### Answer
*Answer will be added later.*

### 300
Registrar's office: what prints? Explain why.

```python
from dataclasses import dataclass

@dataclass
class Student:
    name: str
    gpa: float

s1 = Student("Ava", 3.8)
s2 = Student("Ava", 3.8)
print(s1 == s2)
print(s1 is s2)
```

#### Answer
*Answer will be added later.*

### 400
Arcade power-up: what prints? Explain why.

```python
from dataclasses import dataclass

@dataclass
class Player:
    name: str
    score: int

def boost(player):
    player.score *= 2
    return player

p1 = Player("Alex", 100)
p2 = boost(p1)
print(p1.score, p2.score)
print(p1 is p2)
```

#### Answer
*Answer will be added later.*

### 500
Team roster: what prints? Explain why.

```python
from dataclasses import dataclass

@dataclass
class Player:
    name: str
    score: int

p = Player("Alex", 0)
roster = [p, p, Player("Alex", 0)]
roster[0].score = 50
print(roster[1].score, roster[2].score)
print(roster[0] is roster[1], roster[0] == roster[2])
```

#### Answer
*Answer will be added later.*
