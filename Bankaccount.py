class BankAccount():
    def __init__(self):
        print("-----------Account Creation-----------")
        self.name=input("Enter your name: ")
        self.balance=int(input("How much amount you want to deposit(Minimum 1000): "))
        print(f"Congratulation {self.name} your account has created Successfully with balance {self.balance}")
    def Deposit(self):
        print("-------------Deposit Section-----------")
        amount=int(input("Enter your amount: "))
        self.balance+=amount
        print(f"You deposited {amount} now your value has been updated \n your current balance is {self.balance}")
    def Withdrawl(self):
        print("--------------Withdrawl Section-----------")
        amount=int(input("Enter your Amount: "))
        if(amount>self.balance):
            print("Aukat mai raheke search kar")
            return
        else:
            self.balance-=amount
            print(f'You withdraw the amount {amount} and updated balance is {self.balance}')
            
    def Display(self):
        print(f"Your balance is {self.balance}")

bank=BankAccount()
print("Press button according to your operation")
print("Press 1 for Deposit \nPress 2 for Withdraw and \nPress 3 for Display")
btn=int(input())

match btn:
    case 1:
        bank.Deposit()
    case 2:
        bank.Withdrawl()
    case 3:
        bank.Display()
    case _:
        print("Abe yar tu thoda se andha hai kya sahi button daba na")
