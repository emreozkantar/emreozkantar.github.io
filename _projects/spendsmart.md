---
title: "SpendSmart"
subtitle: "A terminal budget tracker for college students"
order: 2
status: Done
started: 2026-11-18
finished: 2026-11-29
til_tag: spendsmart
key: spendsmart
course: "CSE 1325, Object-Oriented Programming"
role: "Team of 3. My part: Budget.java"
stack: [Java, OOP, EnumMap, File I/O]
summary: "Our CSE 1325 final team project: a Java terminal app that records income and expenses, warns when a category goes over budget, and saves everything to a file. I built the budget part."
---

## The project

SpendSmart is our final team project for CSE 1325 (Object-Oriented Programming). It is a terminal Java app that helps college students see where their money goes. It records income and expenses, compares spending with a limit for each category, shows the balance, and saves everything between runs.

We split it into three parts, one Java file per person:

| File | What it does |
| --- | --- |
| `Main.java` | The menu, and the `Transaction`, `Income` and `Expense` classes |
| `Budget.java` | **My part:** the `Budget` class and the `Category` enum |
| `FinancialReport.java` | The report, the `Reportable` interface and saving to a file |

The menu has seven options: add income, add expense, set budget, view budgets, view transactions, financial report, and save and exit.

## My part: Budget.java

The `Category` enum is shared by the whole app: `INCOME, FOOD, HOUSING, TRANSPORT, SCHOOL, OTHER`. Using an enum means nobody can type a category that doesn't exist.

The `Budget` class keeps one spending limit per category in an `EnumMap<Category, Double>`. It has three jobs:

- **`setLimit`** saves a limit, but only if it makes sense. A limit on `INCOME`, a negative number, or something that isn't a real number throws an `IllegalArgumentException`, and the menu shows an "Invalid input" message.
- **`spent`** adds up all expenses in one category. It goes through the transaction list and counts only `Expense` objects.
- **`status`** compares that total with the limit and returns one line:

```java
return String.format("Spent $%.2f / $%.2f | %s", used, limit,
    used > limit ? "OVER BUDGET" : "Within budget");
```

After every new expense, the menu prints this line, so the user sees the warning right away. `getLimits()` returns a copy of the map, so other classes can read the limits (for example to save them) but can't change them by mistake.

One design choice I like: `Budget` never prints anything. It only calculates and returns text. The menu decides what to show. That made it easy to plug into my teammates' code.

## Testing it

We compile the three files together and run one scenario:

1. Add $500 income.
2. Set a $100 limit for `FOOD`.
3. Add a $120 grocery expense.

The app prints `Spent $120.00 / $100.00 | OVER BUDGET`, and the report shows income $500.00, expenses $120.00 and a balance of $380.00. After save and exit, a second run loads the file and shows the same $380.00 balance. I ran this again while writing this post, and it still works.

## What I learned

- **Encapsulation is about trust.** The limits are private, and `getLimits()` returns a copy. Nobody can break the budget from outside.
- **Validate where the data lives.** `setLimit` checks its own input, so the rule is in one place, not in every menu option.
- **Keep logic and printing apart.** A class that returns text is easier to test and to reuse than a class that prints.
- **`EnumMap` is a good fit** when the keys are an enum. It is type-safe and simple.
- **Teamwork needs clear borders.** With one file per person, my teammates only needed my public methods (`setLimit`, `status`, `getLimits`). They didn't need to know how `Budget` works inside.

## If I had more time

Monthly budgets instead of one running total, editing or deleting a transaction, exact money math with `BigDecimal` instead of `double`, and a graphical interface.
