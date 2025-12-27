const interviews = [
  { type: "DSA", score: "75%", date: "12 Sep 2025" },
  { type: "HR", score: "82%", date: "10 Sep 2025" },
  { type: "System Design", score: "68%", date: "08 Sep 2025" },
];

const RecentInterviews = () => {
  return (
    <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
      <h3 className="text-xl font-semibold mb-4">
        Recent Interviews
      </h3>

      <div className="space-y-3">
        {interviews.map((item, index) => (
          <div
            key={index}
            className="flex justify-between bg-gray-900 p-3 rounded-lg"
          >
            <span>{item.type}</span>
            <span className="text-blue-400">{item.score}</span>
            <span className="text-gray-500 text-sm">{item.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentInterviews;
