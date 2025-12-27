const ReadinessScore = () => {
  return (
    <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
      <h3 className="text-xl font-semibold mb-4">
        Interview Readiness
      </h3>

      <div className="flex items-center gap-6">
        <div className="text-5xl font-bold text-green-500">
          78%
        </div>
        <p className="text-gray-400">
          You are close to being interview-ready. Focus on DSA & System Design.
        </p>
      </div>
    </div>
  );
};

export default ReadinessScore;
