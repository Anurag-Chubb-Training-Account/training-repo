using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp2
{
    interface INotification
    {
        void Send(string message); // gmaps(lat,long)
    }

    class EmailNotification : INotification
    {
        public void Send(string message)
        {
            Console.WriteLine($"Email sent: {message}");
        }
    }

    class SmsNotification : INotification
    {
        public void Send(string message)
        {
            Console.WriteLine($"SMS sent: {message}");
        }
    }

    class WhatsAppNotification : INotification
    {
        public void Send(string message)
        {
            Console.WriteLine($"WhatsApp sent: {message}");
        }
    }

}


/*
1. Why does C# allow multiple interface inheritance but not multiple class inheritance?
C# does not allow a class to inherit from multiple classes because it can create ambiguity when parent classes contain methods or properties with the same name and implementation. This is commonly called the Diamond Problem.

However, C# allows a class to implement multiple interfaces because interfaces primarily define contracts that the implementing class must fulfil. The class provides the actual implementations.

Example:
interface ICamera
{
    void TakePhoto();
}

interface IPhone
{
    void MakeCall();
}

class Smartphone : ICamera, IPhone
{
    public void TakePhoto()
    {
        Console.WriteLine("Taking photo");
    }

    public void MakeCall()
    {
        Console.WriteLine("Making call");
    }
}


Here, Smartphone implements two interfaces.
2. Difference between abstract class and interface
Abstract class	Interface
Used as a common base for related classes	Used to define contracts or capabilities
A class can inherit only one class	A class can implement multiple interfaces
Can have constructors	Cannot have instance constructors
Can have instance fields	Cannot have instance fields
Can have abstract and implemented methods	Can have abstract declarations and default implementations
Can have access modifiers such as private, protected and public	Abstract interface members are public by default
Can maintain instance state	Cannot maintain instance state through instance fields
3. What if we use abstract inside interface methods?
In C#, interface methods are implicitly abstract by default when declared without an implementation.

Therefore, writing abstract explicitly is generally unnecessary.

Both declarations represent an abstract interface method:
interface IEmployee
{
    void Work();
}


interface IEmployee
{
    abstract void Work();
}


The implementing class must provide the implementation unless it is itself abstract.
4. What if we use override inside interface methods?
You cannot use override to declare an ordinary interface method.

For example:
interface IEmployee
{
    override void Work(); // Compilation error
}


Why? override is used to override an inherited virtual or abstract class member, whereas an interface declares a contract rather than overriding a class method.

Note: C# also supports default interface implementations and explicit interface implementations, but these do not make override valid in an ordinary interface declaration.
5. What if we use both abstract and override inside interface methods?
In C#, interface methods are already implicitly abstract, so you don't need to explicitly write the abstract keyword. You also cannot use override when implementing an interface method in a class; you simply declare the method as public and provide its implementation. override is used when overriding a virtual or abstract method inherited from a base class, whereas interface methods are implemented using normal method definitions.

6. Object of an interface cannot be created
You cannot directly instantiate an interface because it does not provide a complete implementation for its abstract members.
IPayment payment = new IPayment(); // Compilation error

However, you can create an interface reference that points to an object of an implementing class:
IPayment payment = new GPay();

payment.Pay();

Output:
Payment using GPay


7.Interface is implemented, not inherited
A class uses the : symbol to implement an interface. The class must provide implementations for the interface's required members (unless the class is abstract).

 */