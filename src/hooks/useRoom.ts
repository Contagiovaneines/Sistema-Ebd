import { useParams } from "react-router-dom";
import { useAppStore } from "../stores/appStore";

export function useRoom(roomId?: string) {
  const params = useParams();
  const rooms = useAppStore((state) => state.rooms);
  const id = roomId || params.id || params.roomId;
  return rooms.find((room) => room.id === id);
}
