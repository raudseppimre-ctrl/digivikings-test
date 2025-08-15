namespace Solution.Services
{
    using System;
    using System.Collections.Generic;
    using System.Globalization;
    using System.IO;
    using Solution.Models;

    /// <summary>
    /// Reads time intervals from a file where each line contains two time values separated by a comma.
    /// </summary>
    public class TimeIntervalFileReader
    {
        private readonly string _timeFormat;

        /// <summary>
        /// Initializes a new instance of the <see cref="TimeIntervalFileReader"/> class with an optional custom time format.
        /// </summary>
        /// <param name="timeFormat">The time format used to parse time values. Defaults to "HH:mm".</param>
        public TimeIntervalFileReader(string timeFormat = "HH:mm")
        {
            _timeFormat = timeFormat;
        }

        /// <summary>
        /// Reads and parses time intervals from a specified file.
        /// </summary>
        /// <param name="filePath">The path to the file containing time intervals.</param>
        /// <returns>A list of <see cref="TimeInterval"/> objects parsed from the file.</returns>
        /// <exception cref="FormatException">
        /// Thrown if a line in the file does not contain exactly two time values separated by a comma,
        /// or if any time value cannot be parsed using the specified time format.
        /// </exception>
        public List<TimeInterval> ReadIntervalsFromFile(string filePath)
        {
            var intervals = new List<TimeInterval>();

            foreach (var line in File.ReadLines(filePath))
            {
                if (string.IsNullOrWhiteSpace(line))
                    continue;

                var parts = line.Split(',');

                if (parts.Length != 2)
                {
                    throw new FormatException($"Invalid line format: '{line}' (expected two time values separated by comma)");
                }

                try
                {
                    var start = DateTime.ParseExact(parts[0].Trim(), _timeFormat, CultureInfo.InvariantCulture);
                    var end = DateTime.ParseExact(parts[1].Trim(), _timeFormat, CultureInfo.InvariantCulture);

                    intervals.Add(new TimeInterval(start, end));
                }
                catch (FormatException ex)
                {
                    throw new FormatException($"Error parsing line '{line}': {ex.Message}", ex);
                }
            }

            return intervals;
        }
    }
}
