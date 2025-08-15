using Solution.Models;

namespace Solution.Services
{
    /// <summary>
    /// Provides methods to calculate overlaps between time intervals.
    /// </summary>
    public class IntervalOverlapSolver
    {
        /// <summary>
        /// Finds the periods during which the maximum number of overlaps occur
        /// based on a list of time intervals.
        /// </summary>
        /// <param name="intervals">A list of <see cref="TimeInterval"/> objects representing the intervals.</param>
        /// <returns>
        /// A list of tuples where each tuple contains the start time, end time, and count
        /// of overlapping intervals during periods of maximum overlap.
        /// </returns>
        public List<(DateTime Start, DateTime End, int Count)> GetMaxOverlapPeriods(List<TimeInterval> intervals)
        {
            var events = new List<(DateTime time, int type)>(); // +1 for arrival, -1 for leaving

            foreach (var interval in intervals)
            {
                events.Add((interval.Start, +1));
                events.Add((interval.End, -1));
            }

            // Sort by time; arrivals (+1) come before departures (-1) when times are equal
            events.Sort((a, b) =>
            {
                int cmp = a.time.CompareTo(b.time);
                if (cmp == 0)
                    return b.type.CompareTo(a.type); // arrivals first
                return cmp;
            });

            var results = new List<(DateTime Start, DateTime End, int Count)>();
            int currentVisitors = 0;
            int maxVisitors = 0;
            DateTime? currentPeriodStart = null;

            foreach (var (time, type) in events)
            {
                currentVisitors += type;

                if (currentVisitors > maxVisitors)
                {
                    // New maximum found
                    maxVisitors = currentVisitors;
                    results.Clear();
                    currentPeriodStart = time;
                }
                else if (currentVisitors == maxVisitors && type == +1)
                {
                    // Starting a period at maximum overlap
                    currentPeriodStart = time;
                }
                else if (currentVisitors == maxVisitors - 1 && type == -1 && currentPeriodStart != null)
                {
                    // Ending a period when visitor count drops
                    results.Add((currentPeriodStart.Value, time, maxVisitors));
                    currentPeriodStart = null;
                }
            }

            return results;
        }

        /// <summary>
        /// Calculates the maximum number of overlapping intervals from a list of basic intervals.
        /// </summary>
        /// <param name="intervals">A list of <see cref="Interval"/> objects representing the intervals in minutes.</param>
        /// <returns>The maximum number of overlaps at any time.</returns>
        public int GetMaxOverlap(List<Interval> intervals)
        {
            var events = new List<(int time, int type)>(); // type: +1 = start, -1 = end

            foreach (var interval in intervals)
            {
                events.Add((interval.Start, +1));
                events.Add((interval.End, -1));
            }

            // Sort by time; at same time, starts (+1) come before ends (-1)
            events.Sort((a, b) =>
            {
                if (a.time == b.time)
                    return a.type.CompareTo(b.type);
                return a.time.CompareTo(b.time);
            });

            int maxOverlap = 0;
            int currentOverlap = 0;

            foreach (var (time, type) in events)
            {
                currentOverlap += type;
                maxOverlap = Math.Max(maxOverlap, currentOverlap);
            }

            return maxOverlap;
        }
    }
}
