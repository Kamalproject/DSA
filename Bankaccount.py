class BankAccount():
    def __init__(self):
        print("-----------Account Creation-----------")
        self.name=input("Enter your name: ")
        self.balance=int(input("How much amount you want to deposit(Minimum 1000): "))
        print(f"Congratulation {self.name} your account has created Successfully with balance {self.balance}")
    def Deposit(self):
        print("-------------Deposit Section-----------")
        amount=int(input("Enter your Money: "))
        self.balance+=amount
        print(f"You deposited {amount} now your value has been updated \n your current balance is {self.balance}")
