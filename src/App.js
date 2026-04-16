import React, { useState } from "react";
import stickersData from "./components/stickers.json";
import { StickerList } from "./components/StickerList";
import { Choice } from "./components/Choice";
import { Container } from "./App.styled";

export const App = () => {
  const [selectedSticker, setSelectedSticker] = useState(null);

  return (
    <Container>
      <Choice sticker={selectedSticker} />

      <StickerList stickers={stickersData} onSelect={setSelectedSticker} />
    </Container>
  );
};

export default App;
