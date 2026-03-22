// c:/Users/DG/Desktop/chat-web/src/components/layout/AppLayout.jsx
import Sidebar from '../sidebar/Sidebar';
import useChatStore from '../../store/useChatStore';

const AppLayout = ({ children }) => {
  const { activeConvId } = useChatStore();

  return (
    <div className="flex h-screen w-full overflow-hidden bg-gray-950 text-gray-200">
      <div className={`${activeConvId ? 'hidden md:flex' : 'flex'} w-full md:w-[300px] lg:w-[350px] flex-col shrink-0 border-r border-gray-800`}>
        <Sidebar />
      </div>
      <div className={`${!activeConvId ? 'hidden md:flex' : 'flex'} flex-1 flex-col overflow-hidden relative`}>
        {children}
      </div>
    </div>
  );
};

export default AppLayout;
