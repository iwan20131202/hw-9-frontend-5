import { Sticker } from "./Sticker";
import { List } from "../App.styled";

export const StickerList = ({ stickers, onSelect }) => {
  return (
    <List>
      {stickers.map((sticker, index) => (
        <Sticker
          key={index}
          sticker={sticker} // Передаємо весь об'єкт
          onSelect={onSelect}
        />
      ))}
    </List>
  );
};
