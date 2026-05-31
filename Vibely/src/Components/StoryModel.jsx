import { useState } from "react"
import { ArrowLeft, TextIcon, ImageIcon } from "lucide-react"

const bgColors = ["#4f46e5", "#7c3aed", "#e11d48", "#ca8a04", "#0d9488"]

const StoryModal = ({ setShowModal, fetchStories }) => {

    const [mode, setMode] = useState("text")
    const [background, setBackground] = useState(bgColors[0])
    const [text, setText] = useState("")
    const [media, setMedia] = useState(null)
    const [previewUrl, setPreviewUrl] = useState(null)

    const handleMediaUpload = (e) => {
        const file = e.target.files?.[0]
        if (file) {
            setMedia(file)
            setPreviewUrl(URL.createObjectURL(file))
        }
    }

    const handleCreateStory = async () => {
        // story creation logic here
    }

    return (
        <div className="fixed inset-0 z-[110] min-h-screen bg-black/80 backdrop-blur
        text-white flex items-center justify-center p-4">
            <div className="w-full max-w-md">

                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <button
                        onClick={() => setShowModal(false)}
                        className="text-white p-2 cursor-pointer">
                        <ArrowLeft />
                    </button>
                    <h2 className="text-lg font-semibold">Create Story</h2>
                    <span className="w-10"></span>
                </div>

                {/* Preview Area */}
                <div
                    className="rounded-lg h-96 flex items-center justify-center relative overflow-hidden"
                    style={{ backgroundColor: background }}>

                    {mode === "text" && (
                        <textarea
                            className="bg-transparent text-white w-full h-full
                            p-6 text-lg resize-none focus:outline-none"
                            placeholder="What's on your mind?"
                            onChange={(e) => setText(e.target.value)}
                            value={text}
                        />
                    )}

                    {mode === "media" && previewUrl && (
                        media?.type.startsWith("image") ? (
                            <img src={previewUrl} alt="" className="object-contain max-h-full" />
                        ) : (
                            <video src={previewUrl} className="object-contain max-h-full" controls />
                        )
                    )}
                </div>

                {/* Background Color Picker */}
                <div className="flex mt-4 gap-2">
                    {bgColors.map((color) => (
                        <button
                            key={color}
                            className={`w-6 h-6 rounded-full cursor-pointer ring-2 ring-offset-1 ring-offset-black
                            ${background === color ? "ring-white" : "ring-transparent"}`}
                            style={{ backgroundColor: color }}
                            onClick={() => setBackground(color)}
                        />
                    ))}
                </div>

                {/* Mode Switcher */}
                <div className="flex gap-2 mt-4">
                    <button
    onClick={() => { setMode("text"); setMedia(null); setPreviewUrl(null) }}
    className={`flex-1 flex items-center justify-center gap-2 p-2 rounded transition-colors ${
        mode === "text" ? "bg-white text-black" : "bg-zinc-800 text-white"
    }`}>
    <TextIcon size={18} /> Text
</button>
                    

                    <label className={`flex-1 flex items-center justify-center gap-2 p-2 rounded cursor-pointer transition-colors ${
                        mode === "media" ? "bg-white text-black" : "bg-zinc-800 text-white"
                    }`}
                        onClick={() => setMode("media")}>
                        <input
                            type="file"
                            accept="image/*,video/*"
                            className="hidden"
                            onChange={handleMediaUpload}
                        />
                        <ImageIcon size={18} /> Media
                    </label>
                </div>

                {/* Submit Button */}
                <button
                    onClick={() => toast.promise(handleCreateStory() , {
                        loading: 'saving...',
                        success:<p>Story Added</p>
                        error: e => <p>{e.message}</p>
                    })}
                    className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 transition-colors
                    text-white py-2 rounded font-medium">
                    Share Story
                </button>

            </div>
        </div>
    )
}

export default StoryModal
