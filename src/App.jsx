import { useState } from 'react'
import TaskIntake from './components/taskIntake'
import { motion, AnimatePresence } from 'framer-motion'
import { Trash2, Check, RotateCcw, ListTodo } from 'lucide-react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])

  const addTask = (title, description) => {
    const newTask = {
      id: Date.now(),
      title,
      description,
      completed: false
    }
    setTasks([newTask, ...tasks])
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
      <header className="mb-16 text-center space-y-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-3 px-6 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 font-medium text-sm mb-4"
        >
          <ListTodo size={18} />
          Workflow Manager
        </motion.div>
        <h1 className="text-6xl font-[800] tracking-tight text-white mb-2">
          Task <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Master</span>
        </h1>
        <p className="text-slate-400 text-lg max-w-md mx-auto">
          Experience the next generation of productivity with our elegant and intuitive task manager.
        </p>
      </header>

      <main className="w-full max-w-3xl space-y-16">
        <section>
          <TaskIntake addTask={addTask} />
        </section>

        <section className="space-y-8">
          <div className="flex items-center justify-between border-b border-slate-700/50 pb-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              Your Tasks
              <span className="bg-slate-800 text-slate-400 text-sm px-3 py-1 rounded-full">{tasks.length}</span>
            </h2>
          </div>

          <div className="grid gap-6">
            <AnimatePresence mode="popLayout">
              {tasks.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-20 px-6 border-2 border-dashed border-slate-800 rounded-3xl text-slate-500 space-y-4"
                >
                  <ListTodo size={48} className="opacity-20" />
                  <p className="text-lg italic">Your workspace is empty. Start by adding a task above.</p>
                </motion.div>
              ) : (
                tasks.map(task => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    key={task.id}
                    className={`group relative p-1 rounded-3xl transition-all duration-300 ${task.completed
                        ? 'bg-slate-800/20'
                        : 'bg-gradient-to-r from-blue-500/10 to-purple-500/10 hover:from-blue-500/20 hover:to-purple-500/20'
                      }`}
                  >
                    <div className={`p-6 rounded-[22px] border transition-all duration-300 flex items-center justify-between gap-6 ${task.completed
                        ? 'bg-slate-900/40 border-slate-800/50 grayscale'
                        : 'bg-slate-900/80 border-slate-700/30 shadow-xl group-hover:border-slate-600/50'
                      }`}>
                      <div className="flex-1 min-w-0 space-y-1">
                        <h3 className={`text-xl font-bold transition-all duration-300 ${task.completed ? 'line-through text-slate-500' : 'text-slate-100'
                          }`}>
                          {task.title}
                        </h3>
                        {task.description && (
                          <p className={`text-sm transition-all duration-300 ${task.completed ? 'line-through text-slate-600' : 'text-slate-400'
                            }`}>
                            {task.description}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => toggleTask(task.id)}
                          className={`p-3 rounded-2xl border transition-all ${task.completed
                              ? 'bg-slate-800 border-slate-700 text-slate-400 hover:text-blue-400'
                              : 'bg-blue-600/10 border-blue-500/30 text-blue-400 hover:bg-blue-600 hover:text-white shadow-lg shadow-blue-500/10'
                            }`}
                          title={task.completed ? "Mark incomplete" : "Mark complete"}
                        >
                          {task.completed ? <RotateCcw size={20} /> : <Check size={20} />}
                        </motion.button>

                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => deleteTask(task.id)}
                          className="p-3 rounded-2xl bg-rose-600/10 border border-rose-500/30 text-rose-400 hover:bg-rose-600 hover:text-white transition-all shadow-lg shadow-rose-500/10"
                          title="Delete task"
                        >
                          <Trash2 size={20} />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>

      <footer className="mt-20 text-slate-600 text-sm font-medium">
        Built with elegance &bull; {new Date().getFullYear()}
      </footer>
    </div>
  )
}

export default App