const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const KNOWN_BIN_DIRS = [
  'C:\\msys64\\ucrt64\\bin',
  'C:\\msys64\\mingw64\\bin',
  'C:\\msys64\\mingw32\\bin',
  'C:\\MinGW\\bin',
  'C:\\TDM-GCC-64\\bin',
  'C:\\Program Files\\Common Files\\Oracle\\Java\\javapath',
];

function findExecutable(names) {
  const pathEnv = process.env.PATH || '';
  const searchDirs = [...pathEnv.split(path.delimiter), ...KNOWN_BIN_DIRS].filter(Boolean);
  for (const name of names) {
    for (const dir of searchDirs) {
      const candidate = path.join(dir, name);
      if (fs.existsSync(candidate)) {
        return { fullPath: candidate, dir };
      }
    }
  }
  return null;
}

function getVersion(exe, args) {
  try {
    const out = execFileSync(exe, args, { encoding: 'utf8', timeout: 5000, stdio: ['ignore', 'pipe', 'pipe'] });
    return (out || '').split(/\r?\n/)[0].trim();
  } catch (err) {
    const combined = `${err.stdout || ''}\n${err.stderr || ''}`.trim();
    return combined.split(/\r?\n/)[0]?.trim() || 'installed';
  }
}

function detectCompilers() {
  const gpp = findExecutable(['g++.exe', 'g++']);
  const gcc = findExecutable(['gcc.exe', 'gcc']);
  const python = findExecutable(['python.exe', 'python3.exe', 'py.exe', 'python3', 'python']);
  const javac = findExecutable(['javac.exe', 'javac']);
  const java = findExecutable(['java.exe', 'java']);

  const extraPathDirs = Array.from(
    new Set([gpp?.dir, gcc?.dir, python?.dir, javac?.dir, java?.dir].filter(Boolean))
  );

  return {
    extraPathDirs,
    languages: {
      cpp17: {
        id: 'cpp17',
        label: 'C++ (G++ 17 / O2)',
        shortLabel: 'C++17',
        ext: '.cpp',
        codemirrorLang: 'cpp',
        available: !!gpp,
        compiler: gpp?.fullPath || null,
        version: gpp ? getVersion(gpp.fullPath, ['--version']) : null,
        timeMultiplier: 1.0,
      },
      cpp20: {
        id: 'cpp20',
        label: 'C++ (G++ 20 / O2)',
        shortLabel: 'C++20',
        ext: '.cpp',
        codemirrorLang: 'cpp',
        available: !!gpp,
        compiler: gpp?.fullPath || null,
        version: gpp ? getVersion(gpp.fullPath, ['--version']) : null,
        timeMultiplier: 1.0,
      },
      c11: {
        id: 'c11',
        label: 'C (GCC 11 / O2)',
        shortLabel: 'C',
        ext: '.c',
        codemirrorLang: 'cpp',
        available: !!gcc,
        compiler: gcc?.fullPath || null,
        version: gcc ? getVersion(gcc.fullPath, ['--version']) : null,
        timeMultiplier: 1.0,
      },
      python3: {
        id: 'python3',
        label: 'Python 3',
        shortLabel: 'Python 3',
        ext: '.py',
        codemirrorLang: 'python',
        available: !!python,
        compiler: python?.fullPath || null,
        version: python ? getVersion(python.fullPath, ['--version']) : null,
        timeMultiplier: 2.5,
      },
      java: {
        id: 'java',
        label: 'Java',
        shortLabel: 'Java',
        ext: '.java',
        codemirrorLang: 'java',
        available: !!(javac && java),
        compiler: javac?.fullPath || null,
        runtime: java?.fullPath || null,
        version: javac ? getVersion(javac.fullPath, ['-version']) : null,
        timeMultiplier: 1.8,
      },
    },
  };
}

const STARTER_TEMPLATES = {
  cpp17: `#include <bits/stdc++.h>
using namespace std;

void solve() {
    // Viết lời giải của bạn tại đây
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    int t = 1;
    cin >> t;
    while (t--) {
        solve();
    }
    return 0;
}
`,
  cpp20: `#include <bits/stdc++.h>
using namespace std;

void solve() {
    // Viết lời giải của bạn tại đây
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    int t = 1;
    cin >> t;
    while (t--) {
        solve();
    }
    return 0;
}
`,
  c11: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        // Viết lời giải của bạn tại đây
    }
    return 0;
}
`,
  python3: `import sys

def solve():
    input_data = sys.stdin.read().split()
    if not input_data:
        return
    # Viết lời giải của bạn tại đây

if __name__ == "__main__":
    solve()
`,
  java: `import java.util.*;
import java.io.*;

public class Main {
    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int t = sc.nextInt();
        while (t-- > 0) {
            // Viết lời giải của bạn tại đây
        }
    }
}
`,
};

module.exports = { detectCompilers, STARTER_TEMPLATES };
