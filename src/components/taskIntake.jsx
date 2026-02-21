import React, { useState } from 'react';
import { PlusCircle, Type, AlignLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const TaskIntake = ({ addTask }) => {
    const [taskName, setTaskName] = useState('');
    const [taskDescription, setTaskDescription] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!taskName.trim()) return;
        addTask(taskName, taskDescription);
        setTaskName('');
        setTaskDescription('');
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-xl mx-auto p-1 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-3xl backdrop-blur-xl border border-white/10 shadow-2xl"
        >
            <div className="bg-slate-900/80 p-8 rounded-[22px] backdrop-blur-md">
                <h2 className="text-3xl font-extrabold mb-8 text-center bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                    Add New Task
                </h2>
                <form className="space-y-6 text-left" onSubmit={handleSubmit}>
                    <div className="space-y-2">
                        <label htmlFor="taskName" className="flex items-center gap-2 text-sm font-semibold text-slate-400 ml-1">
                            <Type size={16} className="text-blue-400" />
                            Task Title
                        </label>
                        <input
                            type="text"
                            id="taskName"
                            value={taskName}
                            onChange={(e) => setTaskName(e.target.value)}
                            placeholder="What needs to be done?"
                            className="w-full px-5 py-4 bg-slate-800/50 border border-slate-700/50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all placeholder-slate-500 text-white text-lg"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="taskDescription" className="flex items-center gap-2 text-sm font-semibold text-slate-400 ml-1">
                            <AlignLeft size={16} className="text-purple-400" />
                            Description (Optional)
                        </label>
                        <textarea
                            id="taskDescription"
                            rows="3"
                            value={taskDescription}
                            onChange={(e) => setTaskDescription(e.target.value)}
                            placeholder="Add some details..."
                            className="w-full px-5 py-4 bg-slate-800/50 border border-slate-700/50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all placeholder-slate-500 resize-none text-white text-lg"
                        ></textarea>
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold rounded-2xl transition-all shadow-xl shadow-blue-500/20 flex items-center justify-center gap-3 text-lg"
                    >
                        <PlusCircle size={24} />
                        Create Task
                    </motion.button>
                </form>
            </div>
        </motion.div>
    );
};

export default TaskIntake;
