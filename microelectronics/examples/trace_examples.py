"""Reproduce the six teaching examples. Requires Python 3, NumPy and Matplotlib.

Run python trace_examples.py or pass one field, for example "rf".
All signals are illustrative except the eight labelled discharge readings.
The examples do not reproduce the authors' simulations or raw measurements.
"""
import argparse
from pathlib import Path

import matplotlib as mpl
import matplotlib.pyplot as plt
import numpy as np
from matplotlib.text import Text

FIELDS = ("analog", "fractional", "rf", "agriculture", "power", "signals")


def traces(area):
    """Return x, first trace, comparison trace and English labels."""
    i = np.arange(101)
    if area in ("analog", "fractional"):
        frequency = np.geomspace(10, 100000, 101)
        z = 1j * frequency / 1000
        first = 1 / (1 + z)
        if area == "analog":
            other = first / (1 + z / 5)
            labels = ("Single pole", "Two poles")
        else:
            other = 1 / (1 + z**0.75)
            labels = ("Order 1", "Order 0.75")
        return (frequency, 20 * np.log10(abs(first)), 20 * np.log10(abs(other)),
                ("Frequency (Hz)", "Gain (dB)", *labels))
    if area == "rf":
        reactance = 2 * i - 100
        def reflection(resistance):
            z = resistance + 1j * reactance
            return abs((z - 50) / (z + 50))
        return (reactance, reflection(50), reflection(100),
                ("Reactance (ohm)", "|Gamma|", "R = 50 ohm", "R = 100 ohm"))
    if area == "agriculture":
        # Labelled points in Fig. 5, DOI 10.46578/humder.1210812.
        # The second trace is an endpoint reference, not a physical fit.
        hours = np.array([0, 6, 12, 18, 24, 30, 36, 38])
        volts = np.array([5, 4.6, 4.1, 3.3, 2.4, 1.5, 0.8, 0.5])
        return (hours, volts, 5 - 4.5 * hours / 38,
                ("Time (h)", "Voltage (V)", "Figure 5", "Endpoint line"))
    if area == "power":
        duty = 0.008 * i
        return (duty, 12 * duty, 12 / (1 - duty),
                ("Duty ratio", "Ideal voltage (V)", "Buck", "Boost"))
    x = np.sin(2 * np.pi * i / 25) + 0.3 * np.cos(2 * np.pi * i / 5)
    smooth = np.convolve(np.pad(x, 2, mode="edge"), np.ones(5) / 5, mode="valid")
    return i, x, smooth, ("Sample", "Amplitude", "Input", "Five-point mean")


def export(area, output):
    x, y, reference, labels = traces(area)
    output.mkdir(parents=True, exist_ok=True)
    data = np.column_stack((x, y, reference))
    np.savetxt(output / f"{area}.csv", data, delimiter=",",
               header=",".join((labels[0], labels[2], labels[3])), comments="")
    with mpl.rc_context({"axes.prop_cycle": mpl.rcParamsDefault["axes.prop_cycle"],
                         "svg.fonttype": "none"}):
        fig, ax = plt.subplots(figsize=(11, 6))
        ax.plot(x, y, marker="o" if area == "agriculture" else None, label=labels[2])
        ax.plot(x, reference, linestyle="--", label=labels[3])
        if area in ("analog", "fractional"):
            ax.set_xscale("log")
        ax.set(xlabel=labels[0], ylabel=labels[1], title=area.capitalize())
        ax.grid(True, alpha=0.25)
        ax.legend()
        for item in fig.findobj(Text):
            item.set_fontsize(18)
        fig.savefig(output / f"{area}.svg", bbox_inches="tight")
        fig.savefig(output / f"{area}.png", dpi=300, bbox_inches="tight")
        plt.close(fig)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("field", nargs="?", choices=FIELDS)
    parser.add_argument("--output", type=Path, default=Path("teaching_traces"))
    args = parser.parse_args()
    for field in ([args.field] if args.field else FIELDS):
        export(field, args.output)
