<!--
  JEOPARDY CLUE FILE — read by jeopardy-python.html

  Format:
    # Board title
    ## Category name | Subtitle        (subtitle is optional)
    ### 100                            (point value; one per clue)
    Clue text (markdown)
    #### Answer
    Answer text (markdown)

  Supported markdown: paragraphs, `inline code`, **bold**, *italic*,
  "- " bullet lists, and fenced ``` code blocks (indentation is kept).
  Headings inside code blocks are ignored, so Python comments are safe.
  A clue left empty shows "(clue not written yet)" on the board.
  Anything inside these HTML comment markers is ignored.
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
`3`

The `coffee = 1` inside `order` creates a separate **local** variable. The global `coffee` is never changed.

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
`30 100`

The parameter `budget` is local to `spend` and **shadows** the global. Changing it inside the function doesn't touch the global `budget`.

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
```
1
2
```

`global tickets` makes the function update the **global** variable, so the count carries over between calls.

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
**Error:** `UnboundLocalError`

Because `score` is assigned inside the function, Python treats it as **local** everywhere in that function, so reading it on the right-hand side fails before it has a value.

Fix: add `global score` as the first line of `add_point`. Then it prints `1`.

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
`8`

`add` uses `global`, so it updates the real `total`. `reset` has no `global`, so `total = 0` only creates a **local** variable. The global is never reset: 0 → 5 → 5 → 8.

## Basic Functions | Skill 8

### 100
A car rental company only rents to drivers who are 25 or older.

Write **just the function header** (with type annotations) for `can_rent`, which takes a driver's age.

#### Answer
```python
def can_rent(age: int) -> bool:
```

### 200
Which docstring for `can_rent` meets expectations? Why?

```python
# A
"""takes an int and returns a bool"""

# B
"""checks whether a driver is old enough to rent a car (25+)"""
```

#### Answer
**B**

A docstring should describe what the function *does*. A just repeats the type annotation.

### 300
A library charges **$0.50 per day** for late books, but never more than **$10** in total.

Implement:

```python
def late_fee(days: int) -> float:
    """library late fee: $0.50 per day, capped at $10"""
```

#### Answer
```python
def late_fee(days: int) -> float:
    """library late fee: $0.50 per day, capped at $10"""
    if days * 0.5 > 10:
        return 10.0
    else:
        return days * 0.5
```

`return min(days * 0.5, 10.0)` also works.

### 400
A movie theater charges **$8** for ages 12 and under, **$15** for ages 13–64, and **$10** for ages 65 and up.

```python
def ticket_price(age: int) -> float:
    """movie ticket price based on age group"""
```

Write the `assert` tests that would catch a mistake like `<` instead of `<=`.

#### Answer
Test **at the boundaries**:

```python
assert ticket_price(12) == 8
assert ticket_price(13) == 15
assert ticket_price(64) == 15
assert ticket_price(65) == 10
```

Tests like `ticket_price(30)` alone would never catch a boundary bug.

### 500
Same theater prices ($8 for 12 and under, $15 for 13–64, $10 for 65+), but **matinee** showings are **$3 off**.

Design `ticket_price`, which takes an age and whether the showing is a matinee: type annotations, docstring, tests, and implementation.

#### Answer
```python
def ticket_price(age: int, matinee: bool) -> float:
    """movie ticket price by age group, with $3 off matinees"""
    if age <= 12:
        price = 8
    elif age <= 64:
        price = 15
    else:
        price = 10
    if matinee:
        price = price - 3
    return price

assert ticket_price(10, False) == 8
assert ticket_price(30, True) == 12
assert ticket_price(70, False) == 10
assert ticket_price(65, True) == 7
```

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
`1`

Starting a product at `0` would make the result always `0`. Sums start at `0`, products start at `1`.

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
`3000`

The `return` is **inside** the loop, so the function returns after the first element. Un-indent `return total` so it runs after the loop (then it prints `12000`).

### 300
A streaming site wants to know how many movie titles are **longer than 10 characters**.

Design `count_long_titles`, which takes a list of titles. You must use `for ... in ...`.

#### Answer
```python
def count_long_titles(titles: list[str]) -> int:
    """counts the titles longer than 10 characters"""
    count = 0
    for title in titles:
        if len(title) > 10:
            count = count + 1
    return count

assert count_long_titles([]) == 0
assert count_long_titles(["Up", "Interstellar"]) == 1
```

### 400
A professor wants only the passing exam scores.

Design `passing`, which takes a list of scores and returns a **new list** of the scores that are **60 or above**. You must use `for ... in ...`.

#### Answer
```python
def passing(scores: list[int]) -> list[int]:
    """the scores that are 60 or above"""
    result = []
    for score in scores:
        if score >= 60:
            result = result + [score]
    return result

assert passing([]) == []
assert passing([45, 60, 92]) == [60, 92]
```

### 500
A climate scientist has daily CO₂ readings (at least one reading).

Design `biggest_jump`, which returns the **largest increase from one day to the next** (or `0` if the readings never go up). You must use `for ... in ...`.

#### Answer
```python
def biggest_jump(readings: list[float]) -> float:
    """largest day-to-day increase (0 if readings never rise)"""
    biggest = 0
    previous = readings[0]
    for reading in readings:
        if reading - previous > biggest:
            biggest = reading - previous
        previous = reading
    return biggest

assert biggest_jump([400]) == 0
assert biggest_jump([410, 412, 411, 416]) == 5
```

The trick: keep track of the **previous** reading as well as the result.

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
`['shirt', 'hat']`

`bag = cart` doesn't copy the list. Both names are **aliases** for the same list, so mutating one shows up in the other.

### 200
What prints? Explain why.

```python
a = [1, 2]
b = a
b = b + [3]
print(a, b)
```

#### Answer
`[1, 2] [1, 2, 3]`

`b + [3]` builds a **new** list, and `b = ...` makes `b` point to it. The original list (still named `a`) was never mutated.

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
```
True
False
```

`==` compares the data (same name and GPA). `is` checks whether they're the **same object**, and they're two separately created objects.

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
```
200 200
True
```

The function receives the **same object** `p1` refers to, mutates it, and returns it. So `p1` and `p2` are aliases.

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
```
50 0
True False
```

`roster[0]` and `roster[1]` are the **same object** (`p`), so changing one changes "both". `roster[2]` is a different object that started equal, but after the change its score (`0`) no longer matches (`50`).
