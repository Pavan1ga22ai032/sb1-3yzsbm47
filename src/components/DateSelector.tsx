import React from 'react';
import DatePicker from 'react-datepicker';
import { Calendar } from 'lucide-react';
import "react-datepicker/dist/react-datepicker.css";

interface DateSelectorProps {
  beforeDate: Date | null;
  afterDate: Date | null;
  onBeforeDateChange: (date: Date | null) => void;
  onAfterDateChange: (date: Date | null) => void;
}

const DateSelector: React.FC<DateSelectorProps> = ({
  beforeDate,
  afterDate,
  onBeforeDateChange,
  onAfterDateChange
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4 flex items-center">
        <Calendar className="w-5 h-5 mr-2 text-blue-600" />
        Time Period Selection
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Before Date (Earlier Period)
          </label>
          <DatePicker
            selected={beforeDate}
            onChange={onBeforeDateChange}
            maxDate={afterDate || new Date()}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholderText="Select start date"
            dateFormat="yyyy-MM-dd"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            After Date (Later Period)
          </label>
          <DatePicker
            selected={afterDate}
            onChange={onAfterDateChange}
            minDate={beforeDate}
            maxDate={new Date()}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholderText="Select end date"
            dateFormat="yyyy-MM-dd"
          />
        </div>

        {beforeDate && afterDate && (
          <div className="mt-4 p-3 bg-blue-50 rounded-lg">
            <h3 className="font-medium text-blue-800 mb-2">Analysis Period</h3>
            <p className="text-blue-700">
              From: {beforeDate.toDateString()}
            </p>
            <p className="text-blue-700">
              To: {afterDate.toDateString()}
            </p>
            <p className="text-sm text-blue-600 mt-1">
              Duration: {Math.ceil((afterDate.getTime() - beforeDate.getTime()) / (1000 * 60 * 60 * 24))} days
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DateSelector;