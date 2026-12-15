set -eo pipefail
node src/render.cjs "$1" "$2" | ffmpeg -y -threads 2 -v error -f rawvideo -pix_fmt rgba -s 1040x330 -r 20 -i - -filter_complex_threads 2 -filter_complex "[0:v]format=rgb24,split[a][b];[a]palettegen[p];[b][p]paletteuse=dither=none:diff_mode=rectangle[out]" -map '[out]' -loop 0 "assets/$1.gif"
