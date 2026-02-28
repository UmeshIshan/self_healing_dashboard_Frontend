import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Search, Filter, Download, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
interface LogEntry {
  id: string;
  timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';
  message: string;
  source: string;
}
const mockLogs: LogEntry[] = [
{
  id: '1',
  timestamp: '2023-10-24 10:45:23.123',
  level: 'INFO',
  message: 'Starting test suite: Authentication Flow',
  source: 'TestRunner'
},
{
  id: '2',
  timestamp: '2023-10-24 10:45:23.456',
  level: 'DEBUG',
  message: 'Initializing database connection pool',
  source: 'Database'
},
{
  id: '3',
  timestamp: '2023-10-24 10:45:24.001',
  level: 'INFO',
  message: 'User created successfully: test_user_1',
  source: 'AuthService'
},
{
  id: '4',
  timestamp: '2023-10-24 10:45:24.234',
  level: 'WARN',
  message: 'Response time exceeded threshold: 150ms',
  source: 'APIGateway'
},
{
  id: '5',
  timestamp: '2023-10-24 10:45:25.678',
  level: 'ERROR',
  message: 'Payment gateway timeout: Connection refused',
  source: 'PaymentService'
},
{
  id: '6',
  timestamp: '2023-10-24 10:45:26.112',
  level: 'INFO',
  message: 'Retrying operation (attempt 1/3)',
  source: 'PaymentService'
},
{
  id: '7',
  timestamp: '2023-10-24 10:45:27.890',
  level: 'INFO',
  message: 'Test suite completed with 1 failure',
  source: 'TestRunner'
},
{
  id: '8',
  timestamp: '2023-10-24 10:45:28.000',
  level: 'INFO',
  message: 'Generating report artifacts',
  source: 'Reporter'
},
{
  id: '9',
  timestamp: '2023-10-24 10:45:28.500',
  level: 'DEBUG',
  message: 'Cleaning up temporary files',
  source: 'System'
},
{
  id: '10',
  timestamp: '2023-10-24 10:45:29.000',
  level: 'INFO',
  message: 'Cleanup complete',
  source: 'System'
}];

export function LogsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [logs, setLogs] = useState(mockLogs);
  const filteredLogs = logs.filter(
    (log) =>
    log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.source.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const getLevelColor = (level: string) => {
    switch (level) {
      case 'INFO':
        return 'text-blue-600';
      case 'WARN':
        return 'text-amber-600';
      case 'ERROR':
        return 'text-red-600';
      case 'DEBUG':
        return 'text-slate-500';
      default:
        return 'text-slate-600';
    }
  };
  return (
    <div className="space-y-6 h-[calc(100vh-100px)] flex flex-col">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 flex-shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">System Logs</h1>
          <p className="text-slate-500">
            Real-time execution logs and system events
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<Download className="w-4 h-4" />}>

            Export
          </Button>
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<Trash2 className="w-4 h-4" />}>

            Clear
          </Button>
        </div>
      </div>

      <Card className="flex-1 flex flex-col overflow-hidden" noPadding>
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex gap-4 items-center">
          <div className="flex-1 max-w-md">
            <Input
              placeholder="Search logs..."
              icon={<Search className="w-4 h-4" />}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white" />

          </div>
          <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>
            Filter
          </Button>
        </div>

        <div className="flex-1 overflow-auto p-4 custom-scrollbar bg-[#0f172a] font-mono text-sm">
          {filteredLogs.length > 0 ?
          <div className="space-y-1">
              {filteredLogs.map((log, index) =>
            <motion.div
              key={log.id}
              initial={{
                opacity: 0,
                x: -10
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              transition={{
                delay: index * 0.05
              }}
              className="flex gap-4 hover:bg-slate-800/50 p-1 rounded">

                  <span className="text-slate-500 flex-shrink-0 w-48">
                    {log.timestamp}
                  </span>
                  <span
                className={`font-bold w-16 flex-shrink-0 ${getLevelColor(log.level)}`}>

                    {log.level}
                  </span>
                  <span className="text-emerald-500 w-32 flex-shrink-0 truncate">
                    [{log.source}]
                  </span>
                  <span className="text-slate-300 break-all">
                    {log.message}
                  </span>
                </motion.div>
            )}
            </div> :

          <div className="flex flex-col items-center justify-center h-full text-slate-500">
              <Search className="w-12 h-12 mb-4 opacity-20" />
              <p>No logs found matching your search</p>
            </div>
          }
        </div>
      </Card>
    </div>);

}