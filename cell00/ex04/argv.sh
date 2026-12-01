#!/bin/sh
if [ "$#" -eq 0 ]; then
	echo "No arguments supplied"
	exit 0
fi

echo "$1"
if [ "$#" -ge 2 ]; then
	echo "$2"
fi
if [ "$#" -ge 3 ]; then
	echo "$3"
fi
