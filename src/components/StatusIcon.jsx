import {
  FaCheckCircle,
  FaSpinner,
  FaTimesCircle,
  FaExclamationTriangle
} from 'react-icons/fa';

const StatusIcon = ({ status }) => {
  switch (status) {
    case 'confirmed':
      return <FaCheckCircle className="text-green-500" />;
    case 'pending':
      return <FaSpinner className="text-yellow-500 animate-spin" />;
    case 'completed':
      return <FaCheckCircle className="text-blue-500" />;
    case 'cancelled':
      return <FaTimesCircle className="text-red-500" />;
    default:
      return <FaExclamationTriangle className="text-ceramic-500" />;
  }
};

export default StatusIcon;
