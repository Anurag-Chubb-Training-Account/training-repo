using ConsoleApp2;

namespace ConsoleApp1
{
    class Developer : Employee3
    {
        public string ProgrammingLanguage { get; set; } = "";

        public void WriteCode()
        {
            Console.WriteLine(
                $"{Name} is writing {ProgrammingLanguage} code"
            );
        }
    }
}