# Chinese Tone Practice

[Open the live trainer](https://mattlau1.github.io/cantonese-tone-trainer/)

Learn to recognize the six Cantonese tones or the four Mandarin tones by ear and match them to their Jyutping or pinyin numbers. Switch languages at the top of the page; the trainer remembers your choice. The trainer works in a browser with no account or microphone required.

## How to practise

1. Play the labeled examples to hear the same syllable in each tone.
2. Choose which tones to practise. All are on by default, and the selection applies to both the examples and the quiz.
3. Play a quiz clip and choose its tone number. The trainer shows the answer and its Jyutping or pinyin immediately.

The quiz shuffles 1,905 Cantonese or 1,792 Mandarin recordings and cycles through the clips for your selected tones before repeating them.

The Mandarin quiz leaves out the neutral tone. Its pitch depends on the syllable before it, so a syllable played alone has no right answer.

Correct answers play a soft chime and start the next clip after half a second. After a mistake, replay the clip as needed and choose Next clip when ready.

## Progress

Accuracy and streak reset when you reload, switch languages or change the selected tones. Each language keeps its own statistics. They combine all tone selections and show daily accuracy for the last 14 practice days, all-time accuracy by tone and the three most frequent mix-ups. The trainer stores daily totals and answer counts only in this browser. Clearing site data erases this history. If storage is unavailable, new results last until reload.

## Run locally

From the repository root, run `python3 -m http.server 3000` and open `http://localhost:3000`. The repository includes the audio files.

## Audio credits

The Cantonese audio is from the [Chinese University of Hong Kong Cantonese dictionary](https://humanum.arts.cuhk.edu.hk/Lexis/lexi-can/), via [Timothy Choi's Cantonese Tone Trainer](https://github.com/tinnamchoi/cantonese-tone-trainer).

The Mandarin audio is adapted from [Audio-CMN](https://github.com/hugolpz/audio-cmn/) (CC BY-SA 4.0, 2015), Chen Wang, Yue Tan, Nicolas Vion, Hugo Pierre Lopez. Chen Wang's clips are in `media/mandarin/wang` and Yue Tan's are in `media/mandarin/tan`. This project selected the clips, trimmed silence, matched loudness and re-encoded them. The adapted files in `media/mandarin` are shared under the same [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) licence.

The quiz interface and code were written for this project.
