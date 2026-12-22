using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp3
{
    class Engine
    {
        public void Start()
        {
            Console.WriteLine("Engine started");
        }

        public void Stop()
        {
            Console.WriteLine("Engine stopped");
        }
    }

    class Car
    {
        private Engine engine = new Engine();

        public void StartCar()
        {
            engine.Start();

            Console.WriteLine("Car started");
        }

        public void StopCar()
        {
            engine.Stop();

            Console.WriteLine("Car stopped");
        }
    }
}

/*
 Composition and Inheritance are two ways of establishing relationships between classes in C#.

The main difference:
- Inheritance: Represents an IS-A relationship.
- Composition: Represents a HAS-A relationship.
1. Inheritance (IS-A relationship)
Inheritance means one class acquires the properties and methods of another class.

Example: A Car IS-A Vehicle.
class Vehicle
{
    public void Start()
    {
        Console.WriteLine("Vehicle started");
    }
}

class Car : Vehicle
{
    public void Drive()
    {
        Console.WriteLine("Car is driving");
    }
}


Program.cs
class Program
{
    static void Main()
    {
        Car car = new Car();

        car.Start(); // Inherited from Vehicle
        car.Drive();
    }
}


Output:
Vehicle started
Car is driving


Here:
- Car inherits from Vehicle.
- Car can directly access the public methods of Vehicle.
- We use : to implement inheritance in C#.
2. Composition (HAS-A relationship)
Composition means one class contains an object of another class and uses its functionality.

Example: A Car HAS-AN Engine.

Classes.cs
class Engine
{
    public void Start()
    {
        Console.WriteLine("Engine started");
    }

    public void Stop()
    {
        Console.WriteLine("Engine stopped");
    }
}

class Car
{
    private Engine engine = new Engine();

    public void StartCar()
    {
        engine.Start();
        Console.WriteLine("Car started");
    }

    public void StopCar()
    {
        engine.Stop();
        Console.WriteLine("Car stopped");
    }
}


Program.cs
class Program
{
    static void Main()
    {
        Car car = new Car();

        car.StartCar();
        car.StopCar();
    }
}


Output:
Engine started
Car started
Engine stopped
Car stopped


Here:
- Car contains an Engine object.
- Car uses the Engine's methods through that object.
- We use an object reference as a member of another class.
3. Key differences
Feature	                            Inheritance	                            Composition
Relationship	                    IS-A	                                HAS-A
Meaning	                            Acquires functionality from parent	    Uses functionality of another object
Implementation	                    :	                                    Object as a class member
Code reuse	                        Through inheritance	                    Through object delegation
Dependency	                        Tightly coupled	                        Generally more flexible
Example	                            Car IS-A Vehicle	                    Car HAS-AN Engine


Composition is often preferred when you want more flexibility because you can change which objects a class uses without changing its inheritance hierarchy.
 */