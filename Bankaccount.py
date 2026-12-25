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



