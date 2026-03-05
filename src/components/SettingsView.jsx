import React, { useState } from "react";
import { Cog6ToothIcon } from "@heroicons/react/24/outline";
import { SectionHeader, Card, Button } from "./SharedUI";
import { useWordCount } from "./WordCountContext";

const SettingsView = React.memo(() => {
  const { dailyGoal, updateDailyGoal } = useWordCount();
  const [loading, setLoading] = useState(false);
  const [newGoal, setNewGoal] = useState(dailyGoal);

  const handleDailyGoalUpdate = async () => {
    if (newGoal === dailyGoal) return;

    try {
      setLoading(true);
      await updateDailyGoal(newGoal);
    } catch (err) {
      console.error("Error updating daily goal:", err);
      setNewGoal(dailyGoal);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 px-6 md:px-10 py-8 bg-gradient-to-b from-black to-zinc-950">

      <SectionHeader
        title="Settings"
        description="Manage your writing preferences."
      />

      <div className="max-w-xl mt-8 space-y-8">

        {/* Writing Goal Card */}
        <Card className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

          <div className="flex items-center gap-3 mb-6">
            <Cog6ToothIcon className="h-6 w-6 text-zinc-400" />
            <h3 className="text-lg font-semibold text-white">
              Daily Writing Goal
            </h3>
          </div>

          <div className="space-y-5">

            <div>
              <label className="block text-sm text-zinc-400 mb-2">
                Target Words Per Day
              </label>

              <input
                type="number"
                value={newGoal}
                onChange={(e) =>
                  setNewGoal(parseInt(e.target.value) || 500)
                }
                min="100"
                max="10000"
                step="100"
                className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-white transition"
              />

              <p className="text-xs text-zinc-500 mt-2">
                Recommended range: 500–2000 words daily.
              </p>
            </div>

            <div className="flex items-center justify-between text-sm text-zinc-400 border-t border-zinc-800 pt-4">
              <span>Current Goal</span>
              <span className="font-medium text-white">
                {dailyGoal.toLocaleString()} words
              </span>
            </div>

            <Button
              onClick={handleDailyGoalUpdate}
              disabled={loading || newGoal === dailyGoal}
              className="w-full py-3 rounded-xl bg-white text-black font-semibold hover:scale-[1.02] transition disabled:opacity-50"
            >
              {loading
                ? "Updating..."
                : newGoal === dailyGoal
                ? "No Changes"
                : "Update Goal"}
            </Button>

          </div>
        </Card>

        {/* Info Section */}
        <div className="text-sm text-zinc-500 leading-relaxed">
          Your daily goal helps you build consistency. Track progress on the
          dashboard and maintain your writing streak.
        </div>

      </div>
    </div>
  );
});

export default SettingsView;
