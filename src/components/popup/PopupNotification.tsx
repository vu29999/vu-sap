import Image from "next/image";
import PopupContainer from "./PopupContentHeader";
import { Checks } from "@phosphor-icons/react";
import BtnFlow from "@/components/ui/BtnFlow";
import { mockNotifications } from "@/mocks/notifications.mock";

interface PopupNotificationProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: React.RefObject<HTMLElement | null>;
}


const PopupNotification = ({ isOpen, onClose, triggerRef }: PopupNotificationProps) => {
  // const [notifications, setNotifications] = useState(mockNotifications);
  const notifications = mockNotifications;

  return (
    <PopupContainer isOpen={isOpen} onClose={onClose} triggerRef={triggerRef}>
      <div className="h-[50rem] w-[38rem] bg-white rounded-2xl shadow-lg border z-50">
        <div className="flex items-center justify-between px-[1.6rem] py-[1.6rem] border-b border-[#E6E6E6]">
          <h3 className="text-h6 font-semibold">알림</h3>
          <button className="flex gap-[0.4rem]">

            <Checks size={16} className="text-success-main cursor-pointer" /><span className="text-sx-02 text-neutral-100">모두 읽음</span>
          </button>
        </div>

        {notifications.length === 0 ? (
          // 🔹 Khi không có thông báo
          <div className="flex flex-col items-center justify-center text-gray-500 mt-[10.2rem]">
            <Image
              src="/images/img-no-notify.png"
              alt="no notification"
              width={140}
              height={140}
            />
            <p className="mt-[4rem] text-h6 text-neutral-100">새로운 알림이 없습니다.</p>
          </div>
        ) : (

          <ul className="ggs m-[0.8rem] overflow-y-auto h-[43rem] pr-[0.8rem] flex flex-col gap-[0.1rem]">
            {mockNotifications.map((item) => (
              <li
                key={item.id}
                className={`flex items-start gap-[1.3rem] py-[0.8rem] px-[0.8rem] hover:bg-primary-surface rounded-[0.8rem]"
              ${!item.unread ? "pl-[2.7rem]" : ""}
              `}
              >
                {item.unread && (
                  <div className="w-2 h-2 bg-success-main rounded-full mt-[0.7rem] ml-[0.3rem]" />
                )}
                <div className="flex justify-between w-full items-center gap-[2.4rem]">
                  <div className="flex-1 text-sm">
                    <p className="text-sx-p02 text-neutral-70">{item.message}</p>
                    <div className="flex items-center mt-1 gap-[0.4rem] text-sx-01 text-neutral-60">
                      {item.avatar && (
                        <Image
                          src={item.avatar}
                          alt="avatar"
                          width={20}
                          height={20}
                          className="rounded-full"
                        />
                      )}
                      <span>{item.time}</span>
                    </div>
                  </div>

                  {(item.type === "follow" || item.type === "reply") && (
                    <BtnFlow
                      className="min-w-[8rem] h-[3.3rem] gap-[0.8rem] px-[1.4rem] font-medium"
                      activeClassName="border border-neutral-100 bg-neutral-100 text-neutral-10"
                      inactiveClassName="border border-neutral-100 bg-neutral-10"
                      size={14}
                    />
                  )}
                </div>
              </li>

            ))}
          </ul>
        )}
      </div>
    </PopupContainer>
  );
};

export default PopupNotification;
