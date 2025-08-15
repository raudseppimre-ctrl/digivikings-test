using Solution.Controllers;

namespace Solution
{
    internal class Program
    {
        static void Main(string[] args)
        {
            if (args == null || args.Length == 0 || string.IsNullOrWhiteSpace(args[0]))
            {
                Console.WriteLine("Please provide the path to the input file as a command-line argument.");
                return;
            }

            try
            {
                string filePath = args[0];
                var controller = new IntervalController();
                var maxPeriods = controller.GetMaxOverlapPeriodsFromFile(filePath);

                foreach (var (start, end, count) in maxPeriods)
                {
                    Console.WriteLine($"{start:HH:mm}-{end:HH:mm};{count}");
                }
            }
            catch (FileNotFoundException ex)
            {
                Console.WriteLine("Error: " + ex.Message);
            }
            catch (FormatException ex)
            {
                Console.WriteLine("Error reading file: " + ex.Message);
            }
        }
    }
}
