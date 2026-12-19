# file organisation

## naming rationale

1. i prefer unique names so i can jump to them quickly with launcher tools.
2. i use single letters so i have room to change my mind on what they stand for (and they help keep the names unique).

## real picture

my windows d drive layout looks like:

<div style="
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 1rem;"
>

```
aspace
├── ai-prompts
├── ai-sessions
├── browser-data
├── configuration
├── installation
├── system-logs
├── system-scripts
├── xx-games
└── xx-files
```

```
fspace
├── cryptomator
├── documents
├── downloads
├── html
├── images
├── logs
├── screenshots
├── scripts
├── shortcuts
├── temporary
├── typst
└── vscode
```

```
pspace
├── d
├── m
├── p
├── scoop
└── wsl
```

```
wspace
├── dev
├── garden
├── xx-edu
└── teach
```

</div>

on my linux machines, however, i usually just keep a single flattened `wspace`, since i do not store my file assets there and linux already has well-established places for programs.

## detailed explanation

- `aspace`: `a` stands for archive or aspect. sub-dirs are self-explanatory.
- `fspace`: `f` stands for flow or fine-grain. sub-dirs are self-explanatory.
- `pspace`: `p` stands for program or process.
  - `d` stands for data.
  - `m` stands for manually installed.
  - `p` stands for portable.
- `wspace`: `w` stands for workbench or wire.
  - `dev` holds standalone projects.
  - `garden` holds projects integrated into the environment, such as `dotfiles`.
