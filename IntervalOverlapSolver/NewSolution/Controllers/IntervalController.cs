using System;
using System.Collections.Generic;
using System.IO;
using Solution.Models;
using Solution.Services;

namespace Solution.Controllers
{
    /// <summary>
    /// Controller responsible for handling operations related to time intervals,
    /// such as reading from a file and calculating overlaps.
    /// </summary>
    public class IntervalController
    {
        private readonly TimeIntervalFileReader _fileReader;
        private readonly IntervalOverlapSolver _overlapSolver;

        /// <summary>
        /// Initializes a new instance of the <see cref="IntervalController"/> class
        /// with default settings for reading time intervals and solving overlaps.
        /// </summary>
        public IntervalController()
        {
            _fileReader = new TimeIntervalFileReader("HH:mm");
            _overlapSolver = new IntervalOverlapSolver();
        }

        /// <summary>
        /// Reads time intervals from a file and calculates the maximum number of overlapping intervals.
        /// </summary>
        /// <param name="filePath">The path to the file containing time intervals.</param>
        /// <returns>The maximum number of overlapping intervals.</returns>
        /// <exception cref="FileNotFoundException">
        /// Thrown if the specified file does not exist.
        /// </exception>
        /// <exception cref="FormatException">
        /// Thrown if the file content is incorrectly formatted.
        /// </exception>
        public int GetMaxOverlapFromFile(string filePath)
        {
            if (!File.Exists(filePath))
            {
                throw new FileNotFoundException($"File not found: {filePath}");
            }

            var intervals = _fileReader.ReadIntervalsFromFile(filePath);

            var basicIntervals = new List<Interval>();

            foreach (var timeInterval in intervals)
            {
                int startMinutes = timeInterval.Start.Hour * 60 + timeInterval.Start.Minute;
                int endMinutes = timeInterval.End.Hour * 60 + timeInterval.End.Minute;
                basicIntervals.Add(new Interval(startMinutes, endMinutes));
            }

            int maxOverlap = _overlapSolver.GetMaxOverlap(basicIntervals);

            return maxOverlap;
        }

        /// <summary>
        /// Reads time intervals from a file and identifies the periods with the maximum number of overlaps.
        /// </summary>
        /// <param name="filePath">The path to the file containing time intervals.</param>
        /// <returns>
        /// A list of tuples containing the start time, end time, and number of overlapping intervals
        /// for each maximum overlap period.
        /// </returns>
        /// <exception cref="FileNotFoundException">
        /// Thrown if the specified file does not exist.
        /// </exception>
        /// <exception cref="FormatException">
        /// Thrown if the file content is incorrectly formatted.
        /// </exception>
        public List<(DateTime Start, DateTime End, int Count)> GetMaxOverlapPeriodsFromFile(string filePath)
        {
            if (!File.Exists(filePath))
            {
                throw new FileNotFoundException($"File not found: {filePath}");
            }

            var intervals = _fileReader.ReadIntervalsFromFile(filePath);

            var periods = _overlapSolver.GetMaxOverlapPeriods(intervals);

            return periods;
        }
    }
}
